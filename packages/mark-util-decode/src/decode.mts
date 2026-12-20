/**
 * @file decode
 * @module mark-util-decode/decode
 */

import { isCode } from '@flex-development/mark-util-character'
import { chars, codes } from '@flex-development/mark-util-symbol'
import type { List } from '@flex-development/mark/core'
import type {
  Chunk,
  Code,
  Encoding,
  FileLike,
  Value
} from '@flex-development/mark/parse'

export default decode

/**
 * Normalize an empty chunk to {@linkcode codes.empty}.
 *
 * @see {@linkcode codes.empty}
 *
 * @this {void}
 *
 * @param {'' | typeof codes.empty} chunk
 *  The empty chunk
 * @return {typeof codes.empty}
 *  The decoded chunk
 */
function decode(this: void, chunk: '' | typeof codes.empty): typeof codes.empty

/**
 * Decode a character code chunk.
 *
 * @see {@linkcode Code}
 *
 * @template {Code} T
 *  The decoded chunk
 *
 * @this {void}
 *
 * @param {T} chunk
 *  The chunk to decode
 * @return {T}
 *  The decoded chunk
 */
function decode<T extends Code>(this: void, chunk: T): T

/**
 * Decode a file or value.
 *
 * @see {@linkcode Encoding}
 * @see {@linkcode FileLike}
 * @see {@linkcode Value}
 *
 * @template {string | typeof codes.empty} T
 *  The decoded chunk
 *
 * @this {void}
 *
 * @param {FileLike | Value} chunk
 *  The file or value to decode
 * @param {Encoding | null | undefined} [encoding]
 *  The character encoding to use when decoding a {@linkcode Uint8Array}.\
 *  Defaults to `utf8`
 * @return {T}
 *  The decoded chunk
 */
function decode<T extends string | typeof codes.empty>(
  this: void,
  chunk: FileLike | Value,
  encoding?: Encoding | null | undefined
): T

/**
 * Decode a chunk, file, or value.
 *
 * @see {@linkcode Chunk}
 * @see {@linkcode Encoding}
 * @see {@linkcode FileLike}
 * @see {@linkcode Value}
 *
 * @template {Chunk} T
 *  The decoded chunk
 *
 * @this {void}
 *
 * @param {Chunk | FileLike | Value} chunk
 *  The chunk, file, or value to decode
 * @param {Encoding | null | undefined} [encoding]
 *  The character encoding to use when decoding a {@linkcode Uint8Array}.\
 *  Defaults to `utf8`
 * @return {T}
 *  The decoded chunk
 */
function decode<T extends Chunk>(
  this: void,
  chunk: Chunk | FileLike | Value,
  encoding?: Encoding | null | undefined
): T

/**
 * Decode a collection of character codes.
 *
 * > 👉 **Note**: Unfrozen input arrays are mutated and returned.\
 * > Sets and frozen arrays are decoded into new arrays.
 *
 * @see {@linkcode Code}
 * @see {@linkcode List}
 *
 * @template {Code} T
 *  The decoded chunk
 *
 * @this {void}
 *
 * @param {List<T>} chunks
 *  The collection to decode
 * @return {T[]}
 *  The list of decoded chunks
 */
function decode<T extends Code>(this: void, chunks: List<T>): T[]

/**
 * Decode a collection of files or values.
 *
 * > 👉 **Note**: Unfrozen input arrays are mutated and returned.\
 * > Sets and frozen arrays are decoded into new arrays.
 *
 * @see {@linkcode Encoding}
 * @see {@linkcode FileLike}
 * @see {@linkcode List}
 * @see {@linkcode Value}
 *
 * @template {string | typeof codes.empty} T
 *  The decoded chunk
 *
 * @this {void}
 *
 * @param {List<FileLike | Value>} chunks
 *  The collection to decode
 * @param {Encoding | null | undefined} [encoding]
 *  The character encoding to use when decoding a {@linkcode Uint8Array}.\
 *  Defaults to `utf8`
 * @return {T[]}
 *  The list of decoded chunks
 */
function decode<T extends string | typeof codes.empty>(
  this: void,
  chunks: List<FileLike | Value>,
  encoding?: Encoding | null | undefined
): T[]

/**
 * Decode a collection of chunks, files, or values.
 *
 * > 👉 **Note**: Unfrozen input arrays are mutated and returned.\
 * > Sets and frozen arrays are decoded into new arrays.
 *
 * @see {@linkcode Chunk}
 * @see {@linkcode Encoding}
 * @see {@linkcode FileLike}
 * @see {@linkcode List}
 * @see {@linkcode Value}
 *
 * @template {Chunk} T
 *  The decoded chunk
 *
 * @this {void}
 *
 * @param {List<Chunk | FileLike | Value>} chunks
 *  The collection to decode
 * @param {Encoding | null | undefined} [encoding]
 *  The character encoding to use when decoding a {@linkcode Uint8Array}.\
 *  Defaults to `utf8`
 * @return {T[]}
 *  The list of decoded chunks
 */
function decode<T extends Chunk>(
  this: void,
  chunks: List<Chunk | FileLike | Value>,
  encoding?: Encoding | null | undefined
): T[]

/**
 * Decode a chunk, file, value, or list.
 *
 * > 👉 **Note**: Unfrozen input arrays are mutated and returned.\
 * > Sets and frozen arrays are decoded into new arrays.
 *
 * @see {@linkcode Chunk}
 * @see {@linkcode Encoding}
 * @see {@linkcode FileLike}
 * @see {@linkcode List}
 * @see {@linkcode Value}
 *
 * @this {void}
 *
 * @param {Chunk | FileLike | List<Chunk | FileLike | Value> | Value} value
 *  The chunk, file, value, or collection to decode
 * @param {Encoding | null | undefined} [encoding]
 *  The character encoding to use when decoding a {@linkcode Uint8Array}.\
 *  Defaults to `utf8`
 * @return {Chunk | Chunk[]}
 *  The decoded chunk or list of chunks
 */
function decode(
  this: void,
  value: Chunk | FileLike | List<Chunk | FileLike | Value> | Value,
  encoding?: Encoding | null | undefined
): Chunk | Chunk[]

/**
 * Decode a chunk, file, value, or list.
 *
 * - Character codes, including the end-of-stream code, are returned unchanged
 * - Grapheme clusters retain their code points
 * - Byte arrays are decoded using [`TextDecoder`][text-decoder]
 * - File-like objects are decoded from their `value` property
 * - Empty strings, including empty decoded byte arrays,
 *   are normalized to {@linkcode codes.empty}
 * - Arrays and sets are decoded item by item.\
 *   Each byte array is decoded independently using the specified `encoding`
 *
 * > 👉 **Note**: Unfrozen input arrays are mutated and returned.\
 * > Sets and frozen arrays are decoded into new arrays.
 *
 * [text-decoder]: https://developer.mozilla.org/docs/Web/API/TextDecoder
 *
 * @this {void}
 *
 * @param {Chunk | FileLike | List<Chunk | FileLike | Value> | Value} value
 *  The chunk, file, buffer, or list to decode
 * @param {Encoding | null | undefined} [encoding]
 *  The character encoding to use when decoding a {@linkcode Uint8Array}.\
 *  Defaults to `utf8`
 * @return {Chunk | Chunk[]}
 *  The decoded chunk or list of chunks
 */
function decode(
  this: void,
  value: Chunk | FileLike | List<Chunk | FileLike | Value> | Value,
  encoding?: Encoding | null | undefined
): Chunk | Chunk[] {
  if (Array.isArray(value) && !Object.isFrozen(value)) {
    for (const [i, item] of value.entries()) { // @ts-expect-error(2345)
      value[i] = decode(item, encoding)
    }

    return value as Chunk[]
  }

  if (Array.isArray(value) || value instanceof Set) {
    return decode([...value as List<Chunk>], encoding)
  }

  if (isCode(value)) return value
  encoding ??= undefined

  if (typeof value === 'object' && 'value' in value) {
    value = value.value
  }

  if (typeof value !== 'string') {
    value = new TextDecoder(encoding).decode(value as Uint8Array)
  }

  if (value === chars.empty) {
    value = codes.empty
  }

  return value
}
