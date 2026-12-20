/**
 * @file serializeChunks
 * @module mark-util-serialize/serializeChunks
 */

import { streamBreak } from '@flex-development/mark-util-character'
import { chars, codes } from '@flex-development/mark-util-symbol'
import type {
  Chunk,
  CodeCheck,
  CodePoint,
  SerializeOptions
} from '@flex-development/mark/parse'
import { ok } from 'devlop'

export default serializeChunks

/**
 * Serialize a list of chunks to a string.
 *
 * String chunks are preserved as-is.\
 * Grapheme chunks, as well as numeric chunks representing Unicode code points,
 * are converted to their corresponding strings.
 *
 * Normalized line endings are restored.\
 * The `bos`, `empty`, and `eos` codes are omitted.
 *
 * By default, normalized horizontal tabs are serialized to tab characters,
 * and their associated virtual spaces are omitted.\
 * A run of virtual spaces without an immediately preceding normalized
 * horizontal tab in the slice is serialized to spaces.\
 * Set `options` or `options.expandTabs` to `true` to serialize normalized
 * horizontal tabs and their virtual spaces to spaces instead.
 *
 * The `breaks` option controls serialization of stream break codes:
 *
 * - `false` / `undefined` (default): serialize to an empty string
 * - `true`: serialize to a space
 * - `string`: serialize to the specified string
 * - `null`: fall back to normal chunk serialization
 *
 * The `break` option specifies the predicate used to identify stream breaks.\
 * It defaults to the `streamBreak` predicate
 * from [`mark-util-character`][mark-util-character].\
 * Stream break predicates are only called on character code chunks that have
 * not already been handled as normalized line endings, whitespace, or other
 * built-in sentinels.\
 * It is not called when `breaks` is `null`.
 *
 * [mark-util-character]: https://github.com/flex-development/mark/tree/main/packages/mark-util-character
 *
 * @see {@linkcode Chunk}
 * @see {@linkcode SerializeOptions}
 *
 * @this {void}
 *
 * @param {Chunk[]} chunks
 *  The chunks to serialize
 * @param {SerializeOptions | boolean | null | undefined} [options]
 *  The serialization options or whether to expand tabs
 * @return {string}
 *  The serialized `chunks`
 * @throws {RangeError}
 *  If an invalid Unicode code point is being serialized.\
 *  For example, setting `breaks` to `null` and serializing `codes.break` throws
 *  because the default stream break code is not a Unicode code point
 */
function serializeChunks(
  this: void,
  chunks: Chunk[],
  options?: SerializeOptions | boolean | null | undefined
): string {
  if (typeof options === 'boolean' || !options) {
    options = { expandTabs: options }
  }

  /**
   * The serialized chunks.
   *
   * @const {string[]} result
   */
  const result: string[] = []

  /**
   * The index of the current chunk.
   *
   * @var {number} index
   */
  let index: number = -1

  /**
   * Whether the current character code represents a horizontal tab.
   *
   * @var {boolean} tab
   */
  let tab: boolean = false

  while (++index < chunks.length) {
    /**
     * The current chunk.
     *
     * @const {Chunk | undefined} chunk
     */
    const chunk: Chunk | undefined = chunks[index]

    ok(typeof chunk !== 'undefined', 'expected `chunk`')

    /**
     * The serialized chunk.
     *
     * @var {string | undefined} value
     */
    let value: string | undefined

    if (typeof chunk === 'string') {
      value = chunk
    } else if (Array.isArray<CodePoint>(chunk)) {
      value = chunk.map(point => String.fromCodePoint(point)).join(chars.empty)
    } else {
      switch (true) {
        case chunk === codes.bos:
        case chunk === codes.empty:
        case chunk === codes.eos:
          value = chars.empty
          break
        case chunk === codes.carriageReturn:
          value = chars.cr
          break
        case chunk === codes.lineFeed:
          value = chars.lf
          break
        case chunk === codes.carriageReturnLineFeed:
          value = chars.carriageReturnLineFeed
          break
        case chunk === codes.horizontalTab:
          value = options.expandTabs ? chars.space : chars.ht
          break
        case chunk === codes.virtualSpace:
          if (!options.expandTabs && tab) continue
          value = chars.space
          break
        case options.breaks !== null && isBreak(chunk, options.break):
          if (typeof options.breaks === 'string') {
            value = options.breaks
          } else {
            value = options.breaks ? chars.space : chars.empty
          }

          break
        default:
          ok(typeof chunk === 'number', 'expected code point')

          // serialize a possible unicode code point.
          // most special stream codes have been handled.
          // an invalid code point will cause `String.fromCodePoint` to throw.
          value = String.fromCodePoint(chunk)
      }
    }

    tab = chunk === codes.horizontalTab
    result.push(value)
  }

  return result.join(chars.empty)
}

/**
 * Check whether `chunk` represents a stream break.
 *
 * By default, the {@linkcode streamBreak} predicate is used to test chunks.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Chunk} chunk
 *  The chunk to check
 * @param {CodeCheck | null | undefined} [test]
 *  The stream break predicate
 * @return {boolean}
 *  Whether `chunk` represents a stream break
 */
function isBreak(
  this: void,
  chunk: Chunk,
  test?: CodeCheck | null | undefined
): boolean {
  return (test ?? streamBreak)(chunk)
}
