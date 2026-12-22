/**
 * @file Interfaces - Options
 * @module mark-parser/interfaces/Options
 */

import type {
  FinalizeContext,
  Initialize
} from '@flex-development/mark-parser'
import type {
  CodeCheck,
  CodePoint,
  CreateExtensions,
  CreateToken,
  Extensions,
  Point
} from '@flex-development/mark/parse'
import type { u } from '@flex-development/unist-util-builder'

/**
 * Options for configuring a tokenizer.
 */
interface Options {
  /**
   * Check if a character code represents a stream break.
   *
   * @see {@linkcode CodeCheck}
   *
   * @default import('@flex-development/mark-util-character').streamBreak
   */
  break?: CodeCheck | null | undefined

  /**
   * The stream break code returned by lookahead when no further chunks are
   * available and end of stream has not been reached.
   *
   * @see {@linkcode CodePoint}
   *
   * @default codes.break
   */
  breakcode?: CodePoint | null | undefined

  /**
   * The namespace of the debug logger.
   *
   * @default 'mark-parser'
   */
  debug?: string | null | undefined

  /**
   * Check if a character code represents a line ending.
   *
   * @see {@linkcode CodeCheck}
   *
   * @default import('@flex-development/mark-util-character').eol
   */
  eol?: CodeCheck | null | undefined

  /**
   * A syntax extension, a list of syntax extensions, or a factory function.
   *
   * @see {@linkcode CreateExtensions}
   * @see {@linkcode Extensions}
   */
  extensions?: CreateExtensions | Extensions | null | undefined

  /**
   * Finalize the tokenization context.
   *
   * @see {@linkcode FinalizeContext}
   */
  finalizeContext?: FinalizeContext | null | undefined

  /**
   * The point before the first character in the content.
   *
   * @see {@linkcode Point}
   *
   * @default
   *  { column: 1, line: 1, offset: 0 }
   */
  from?: Point | null | undefined

  /**
   * The initial construct, a record of initial constructs,
   * or a function that returns either.
   *
   * @see {@linkcode Initialize}
   */
  initialize: Initialize

  /**
   * Create a new token.
   *
   * @see {@linkcode CreateToken}
   * @see {@linkcode u}
   *
   * @default u
   */
  token?: CreateToken | null | undefined
}

export type { Options as default }
