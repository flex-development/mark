/**
 * @file Interfaces - Preprocessor
 * @module mark/parse/interfaces/Preprocessor
 */

import type {
  Chunk,
  Code,
  Encoding,
  FileLike,
  Grapheme,
  Value
} from '@flex-development/mark/parse'

/**
 * Turn input into chunks.
 *
 * @see {@linkcode Chunk}
 * @see {@linkcode Code}
 * @see {@linkcode Encoding}
 * @see {@linkcode FileLike}
 * @see {@linkcode Value}
 *
 * @template {Chunk} [T]
 *  The output chunk type
 */
interface Preprocessor<T extends Chunk = Chunk> {
  /**
   * Turn `value` into chunks.
   *
   * @see {@linkcode Code}
   * @see {@linkcode Encoding}
   * @see {@linkcode FileLike}
   * @see {@linkcode Grapheme}
   * @see {@linkcode Value}
   *
   * @this {void}
   *
   * @param {Code | FileLike | Grapheme | Value | undefined} value
   *  The code, file, grapheme, or value to preprocess
   * @param {Encoding | null | undefined} encoding
   *  The character encoding to use when `value`
   *  or its contents is an {@linkcode Uint8Array}
   * @param {true} end
   *  Whether the end of stream has been reached
   * @return {[...NonNullable<T>[], null]}
   *  The list of chunks
   */
  (
    this: void,
    value: Code | FileLike | Grapheme | Value | undefined,
    encoding: Encoding | null | undefined,
    end: true
  ): [...NonNullable<T>[], null]

  /**
   * Turn `value` into chunks.
   *
   * @see {@linkcode Code}
   * @see {@linkcode Encoding}
   * @see {@linkcode FileLike}
   * @see {@linkcode Grapheme}
   * @see {@linkcode Value}
   *
   * @this {void}
   *
   * @param {Code | FileLike | Grapheme | Value | undefined} value
   *  The code, file, grapheme, or value to preprocess
   * @param {Encoding | null | undefined} [encoding]
   *  The character encoding to use when `value`
   *  or its contents is an {@linkcode Uint8Array}
   * @param {false | null | undefined} [end]
   *  Whether the end of stream has been reached
   * @return {NonNullable<T>[]}
   *  The list of chunks
   */
  (
    this: void,
    value: Code | FileLike | Grapheme | Value | undefined,
    encoding?: Encoding | null | undefined,
    end?: false | null | undefined
  ): NonNullable<T>[]

  /**
   * Turn `value` into chunks.
   *
   * > 👉 **Note**: When the end-of-stream state is unknown, {@linkcode T} must
   * > include `null` to account for the end-of-stream code.
   *
   * @see {@linkcode Code}
   * @see {@linkcode Encoding}
   * @see {@linkcode FileLike}
   * @see {@linkcode Grapheme}
   * @see {@linkcode Value}
   *
   * @this {void}
   *
   * @param {Code | FileLike | Grapheme | Value | undefined} value
   *  The code, file, grapheme, or value to preprocess
   * @param {Encoding | null | undefined} [encoding]
   *  The character encoding to use when `value`
   *  or its contents is an {@linkcode Uint8Array}
   * @param {(null extends T ? boolean : false) | null | undefined} [end]
   *  Whether the end of stream has been reached
   * @return {T[]}
   *  The list of chunks
   */
  (
    this: void,
    value: Code | FileLike | Grapheme | Value | undefined,
    encoding?: Encoding | null | undefined,
    end?: (null extends T ? boolean : false) | null | undefined
  ): T[]
}

export type { Preprocessor as default }
