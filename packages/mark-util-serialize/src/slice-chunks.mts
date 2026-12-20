/**
 * @file sliceChunks
 * @module mark-util-serialize/sliceChunks
 */

import { chars } from '@flex-development/mark-util-symbol'
import type {
  Chunk,
  CodePoint,
  Grapheme,
  Position
} from '@flex-development/mark/parse'
import { ok } from 'devlop'

export default sliceChunks

/**
 * Get the chunks spanning a token (or location).
 *
 * The start of the range is inclusive, and the end is exclusive.\
 * Both places must refer to the supplied chunk stream.
 *
 * Numeric chunks are addressed by `_index` only.\
 * String chunks are addressed by `_index` and `_bufferIndex`.\
 * Grapheme chunks are addressed by `_index` and `_graphIndex`.
 *
 * The `_index` field of each place addresses a chunk.\
 * Within a string chunk, `_bufferIndex` is a UTF-16 code unit index.\
 * Within a grapheme chunk, `_graphIndex` is a code point index.\
 * At the start of a grapheme or string chunk, both internal indices may be `-1`
 * before the applicable index is initialized.\
 * An uninitialized chunk-relative index and an index of `0` address the same
 * location at that boundary.
 *
 * A string chunk is sliced when the range starts or ends within it.\
 * A sliced grapheme containing only one code point is returned as a numeric
 * chunk rather than a grapheme chunk.
 *
 * An empty array is returned when `chunks` is empty.\
 * An array containing an empty string is returned when `range` is empty,
 * but `chunks` is not.
 *
 * @this {void}
 *
 * @param {Chunk[]} chunks
 *  The slice of chunks
 * @param {Position} range
 *  The position in stream
 * @return {Chunk[]}
 *  The list of chunks spanning `range`
 */
function sliceChunks(this: void, chunks: Chunk[], range: Position): Chunk[] {
  const {
    _bufferIndex: endBufferIndex,
    _graphIndex: endGraphIndex,
    _index: endIndex
  } = range.end
  const {
    _bufferIndex: startBufferIndex,
    _graphIndex: startGraphIndex,
    _index: startIndex
  } = range.start

  /**
   * The chunks spanning {@linkcode range}.
   *
   * @var {Chunk[]} view
   */
  let view: Chunk[] = []

  if (!chunks.length) {
    // no chunks, no view.
  } else if (startIndex === endIndex) { // within the same chunk.
    // at the start of a chunk, an uninitialized chunk-relative index and an
    // index of zero represent the same location.
    if (
      Math.max(0, startBufferIndex) === Math.max(0, endBufferIndex) &&
      Math.max(0, startGraphIndex) === Math.max(0, endGraphIndex)
    ) {
      view = [chars.empty]
    } else if (startGraphIndex > -1 || endGraphIndex > -1) {
      // slice grapheme chunk.
      ok(endGraphIndex > -1, 'expected non-negative end graph index')
      ok(Array.isArray(chunks[startIndex]), 'expected grapheme chunk')

      /**
       * The starting code point index in the grapheme chunk.
       *
       * @const {number} start
       */
      const start: number = Math.max(0, startGraphIndex)

      view = sliceGrapheme(chunks[startIndex], start, endGraphIndex)
    } else { // slice string chunk.
      ok(endBufferIndex > -1, 'expected non-negative end buffer index')
      ok(typeof chunks[startIndex] === 'string', 'expected string chunk')

      /**
       * The starting UTF-16 code unit index in the string chunk.
       *
       * @const {number} start
       */
      const start: number = Math.max(0, startBufferIndex)

      view = [chunks[startIndex].slice(start, endBufferIndex)]
    }
  } else { // spanning multiple chunks.
    view = chunks.slice(startIndex, endIndex)

    if (startBufferIndex > -1) { // starts inside string chunk.
      /**
       * The first chunk in the slice.
       *
       * @const {Chunk | undefined} head
       */
      const head: Chunk | undefined = view[0]

      // replace `head` with slice of itself.
      ok(typeof head === 'string', 'expected string chunk')
      view[0] = head.slice(startBufferIndex)
    } else if (startGraphIndex > -1) { // starts inside grapheme chunk.
      /**
       * The first chunk in the slice.
       *
       * @const {Chunk | undefined} head
       */
      const head: Chunk | undefined = view[0]

      ok(Array.isArray(head), 'expected grapheme chunk')
      view[0] = sliceGrapheme(head, startGraphIndex, head.length)[0]!
    }

    if (endBufferIndex > 0) { // ends inside string chunk.
      ok(typeof chunks[endIndex] === 'string', 'expected string chunk')
      view.push(chunks[endIndex].slice(0, endBufferIndex))
    } else if (endGraphIndex > 0) { // ends inside grapheme chunk.
      ok(Array.isArray(chunks[endIndex]), 'expected grapheme chunk')
      view.push(sliceGrapheme(chunks[endIndex], 0, endGraphIndex)[0]!)
    }
  }

  return view
}

/**
 * Slice a grapheme chunk.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {CodePoint[]} grapheme
 *  The grapheme chunk
 * @param {number} start
 *  The start code point index
 * @param {number} end
 *  The end code point index
 * @return {Chunk[]}
 *  The sliced grapheme
 */
function sliceGrapheme(
  this: void,
  grapheme: Grapheme,
  start: number,
  end: number
): Chunk[] {
  /**
   * The sliced grapheme.
   *
   * @const {CodePoint[]} slice
   */
  const slice: CodePoint[] = grapheme.slice(start, end)

  // slice an entire grapheme, or part of it.
  ok(slice.length, 'expected at least `1` code point in sliced `grapheme`')
  return [slice.length > 1 ? slice as unknown as Grapheme : slice.shift()!]
}
