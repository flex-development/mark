/**
 * @file compile
 * @module examples/splat/compile/compile
 */

import { preprocess } from '@flex-development/mark-parser'
import type {
  Chunk,
  ContentType,
  Encoding,
  FileLike,
  ParseContext,
  TokenizeContext,
  Value
} from '@flex-development/mark/parse'
import type { Root } from '@flex-development/splat/ast'
import type { Options } from '@flex-development/splat/compile'
import { parse, postprocess } from '@flex-development/splat/parse'
import { constants } from '@flex-development/splat/symbol'
import compiler from './compiler.mts'

export default compile

/**
 * Turn an input pattern into a syntax tree.
 *
 * @see {@linkcode Encoding}
 * @see {@linkcode FileLike}
 * @see {@linkcode Options}
 * @see {@linkcode Root}
 * @see {@linkcode Value}
 *
 * @this {void}
 *
 * @param {FileLike | Value | null | undefined} value
 *  The source file or content to parse
 * @param {Encoding | null | undefined} [encoding]
 *  The character encoding to use when `value` or its contents
 *  is an {@linkcode Uint8Array}
 * @param {Options | null | undefined} [options]
 *  The tree creation options
 * @return {Root}
 *  splat ast
 */
function compile(
  this: void,
  value: FileLike | Value | null | undefined,
  encoding?: Encoding | null | undefined,
  options?: Options | null | undefined
): Root

/**
 * Turn an input pattern into a syntax tree.
 *
 * @see {@linkcode FileLike}
 * @see {@linkcode Options}
 * @see {@linkcode Root}
 * @see {@linkcode Value}
 *
 * @this {void}
 *
 * @param {FileLike | Value | null | undefined} value
 *  The source file or content to parse
 * @param {Options | null | undefined} [options]
 *  The tree creation options
 * @return {Root}
 *  splat ast
 */
function compile(
  this: void,
  value: FileLike | Value | null | undefined,
  options?: Options | null | undefined
): Root

/**
 * Turn an input pattern into a syntax tree.
 *
 * @see {@linkcode Encoding}
 * @see {@linkcode FileLike}
 * @see {@linkcode Options}
 * @see {@linkcode Root}
 * @see {@linkcode Value}
 *
 * @this {void}
 *
 * @param {FileLike | Value | null | undefined} value
 *  The source file or content to parse
 * @param {Encoding | Options | null | undefined} [encoding]
 *  The character encoding to use when `value` or its contents
 *  is an {@linkcode Uint8Array}, or configuration options
 * @param {Options | null | undefined} [options]
 *  The tree creation options
 * @return {Root}
 *  splat ast
 */
function compile(
  this: void,
  value: FileLike | Value | null | undefined,
  encoding?: Encoding | Options | null | undefined,
  options?: Options | null | undefined
): Root {
  if (encoding && typeof encoding === 'object') {
    options = encoding
    encoding = undefined
  }

  /**
   * The chunks to write.
   *
   * @const {Chunk[]} chunks
   */
  const chunks: Chunk[] = preprocess(options)(value, undefined, true)

  /**
   * The parse context.
   *
   * @const {ParseContext} parser
   */
  const parser: ParseContext = parse({ from: options?.from })

  /**
   * The content type of the parser to create.
   *
   * @var {ContentType} contentType
   */
  let contentType: ContentType

  /**
   * The tokenization context.
   *
   * @var {TokenizeContext} context
   */
  let context: TokenizeContext

  contentType = options?.contentType ?? constants.contentTypePattern
  context = parser[contentType](options?.from)

  return compiler(options)(postprocess(context.write(chunks)))
}
