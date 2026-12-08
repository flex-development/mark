/**
 * @file preprocess
 * @module mark-parser/preprocess
 */

import { eol, htab } from '@flex-development/mark-util-character'
import { decode } from '@flex-development/mark-util-decode'
import { codes, constants } from '@flex-development/mark-util-symbol'
import type {
  Chunk,
  Code,
  CodePoint,
  Encoding,
  FileLike,
  Grapheme,
  PreprocessOptions,
  Preprocessor,
  Value
} from '@flex-development/mark/parse'
import { equal } from 'devlop'
import nil from './internal/nil.mts'

export default preprocess

/**
 * Create a preprocessor to turn a value into chunks.
 *
 * @see {@linkcode Preprocessor}
 * @see {@linkcode PreprocessOptions}
 *
 * @this {void}
 *
 * @param {PreprocessOptions | null | undefined} [options]
 *  The configuration options
 * @return {Preprocessor}
 *  The preprocessor
 */
function preprocess(
  this: void,
  options?: PreprocessOptions | null | undefined
): Preprocessor {
  /**
   * The number of columns represented by a horizontal tab.
   *
   * @const {number} tabSize
   */
  const tabSize: number = options?.tabSize ?? constants.tabSize

  /**
   * The grapheme segmenter.
   *
   * @const {Intl.Segmenter} segmenter
   */
  const segmenter: Intl.Segmenter = new Intl.Segmenter(undefined, {
    granularity: 'grapheme'
  })

  return preprocessor as Preprocessor

  /**
   * @this {void}
   *
   * @param {Code | FileLike | Grapheme | Value | undefined} value
   *  The code, file, grapheme, or value to preprocess
   * @param {Encoding | null | undefined} [encoding]
   *  The character encoding to use when `value`
   *  or its contents is {@linkcode Uint8Array}
   * @param {boolean | null | undefined} [end]
   *  Whether the end of stream has been reached
   * @return {Chunk[]}
   *  The list of chunks
   */
  function preprocessor(
    this: void,
    value: Code | FileLike | Grapheme | Value | undefined,
    encoding?: Encoding | null | undefined,
    end?: boolean | null | undefined
  ): Chunk[] {
    /**
     * The list of chunks.
     *
     * @const {Chunk[]} chunks
     */
    const chunks: Chunk[] = []

    // add character code chunk.
    if (typeof value === 'number') {
      if (value !== codes.empty || options?.allowEmptyChunk) chunks.push(value)
      if (end) chunks.push(codes.eos)
      return chunks
    }

    // add graphmeme chunk.
    if (Array.isArray(value)) {
      chunks.push(value)
      if (end) chunks.push(codes.eos)
      return chunks
    }

    // decode file or value and extract chunks.
    if (!nil(value)) {
      /**
       * The decoded chunk.
       *
       * @var {Chunk | undefined} decoded
       */
      let decoded: Chunk | undefined = decode(value, encoding)

      if (typeof decoded === 'number') {
        equal(decoded, codes.empty, 'expected `codes.empty`')
        if (options?.allowEmptyChunk) chunks.push(codes.empty)
        if (end) chunks.push(codes.eos)
        return chunks
      }

      // value is now decoded.
      value = decoded

      /**
       * The current visual column.
       *
       * Used to determine how many virtual spaces follow a horizontal tab.
       *
       * @var {number} column
       */
      let column: number = 1

      /**
       * The index of the current character code.
       *
       * @var {number} index
       */
      let index: number = 0

      /**
       * The index to start the next string chunk at.
       *
       * @var {number} sliceIndex
       */
      let sliceIndex: number = 0

      // move past byte order mark.
      if (options?.ignoreBOM && value.codePointAt(0) === codes.bom) index++

      // store chunks.
      while (index < value.length) {
        /**
         * The current character code.
         *
         * @const {CodePoint} code
         */
        const code: CodePoint = value.codePointAt(index)!

        /**
         * The difference between the next column and the current column.
         *
         * @var {number} k
         */
        let k: number = code > 0xffff ? 2 : 1

        // continue building string chunk.
        if (code !== codes.nul && !(options?.eol ?? eol)(code) && !htab(code)) {
          index += k
          continue
        }

        // string chunk before `nul`, eol, or horizontal tab.
        if (sliceIndex < index) {
          /**
           * The string chunk.
           *
           * @const {string} chunk
           */
          const chunk: string = value.slice(sliceIndex, index)

          graphemes(chunk, chunks)
          column += [...chunk].length
        }

        // process character code.
        switch (code) {
          case codes.cr: // carriage return.
            /**
             * The index of the next character code.
             *
             * @const {number} nextIndex
             */
            const nextIndex: number = index + 1

            /**
             * The next character code.
             *
             * @const {Code | undefined} next
             */
            const next: Code | undefined = value.codePointAt(nextIndex)

            if (next === codes.lf) {
              chunks.push(codes.carriageReturnLineFeed)
              index = nextIndex
            } else {
              chunks.push(codes.carriageReturn)
            }

            column = 1
            break
          case codes.ht:
            /**
             * The next column.
             *
             * @const {number} n
             */
            const n: number = Math.ceil(column / tabSize) * tabSize

            // normalize horizontal tab into virtual tab and spaces.
            chunks.push(codes.horizontalTab)
            while (column++ < n) chunks.push(codes.virtualSpace)

            break
          case codes.lf: // add virtual line feed.
            chunks.push(codes.lineFeed)
            column = 1
            break
          case codes.nul: // replace `nul` with replacement character.
            if (options?.nul !== false) chunks.push(codes.nul)
            else chunks.push(codes.replacementCharacter)
            column++
            break
          default: // unusual line terminator.
            chunks.push(code)
            column = 1
        }

        index += k
        sliceIndex = index
      }

      // final string chunk.
      if (sliceIndex < value.length) graphemes(value.slice(sliceIndex), chunks)
    }

    return end && chunks.push(codes.eos), chunks
  }

  /**
   * Segment a string into chunks with respect for graphemes.
   *
   * Graphemes containing multiple code points are turned into tuple chunks.\
   * Ordinary strings remain string chunks.
   *
   * @this {void}
   *
   * @param {string} value
   *  The string to segment
   * @param {Chunk} chunks
   *  The current list of chunks
   * @return {undefined}
   */
  function graphemes(this: void, value: string, chunks: Chunk[]): undefined {
    /**
     * The start index of the next string chunk.
     *
     * @var {number} next
     */
    let next: number = 0

    for (const { index, segment } of segmenter.segment(value)) {
      /**
       * The code points in the current grapheme cluster.
       *
       * @const {CodePoint[]} codes
       */
      const codes: CodePoint[] = [...segment].map(ch => ch.codePointAt(0)!)

      // continue building ordinary string chunk.
      if (codes.length === 1) continue

      // string chunk before grapheme cluster.
      if (next < index) chunks.push(value.slice(next, index))

      // add multi-point grapheme cluster.
      chunks.push(Object.freeze(codes) as Grapheme)
      next = index + segment.length
    }

    // final ordinary string chunk.
    if (next < value.length) chunks.push(value.slice(next))
    return void value
  }
}
