/**
 * @file Interfaces - Options
 * @module examples/micromark/parse/interfaces/Options
 */

import type { Extension, Point } from '@flex-development/mark/parse'

/**
 * Options used for parsing markdown.
 */
interface Options {
  /**
   * The list of syntax extensions to apply.
   *
   * @see {@linkcode AnyExtension}
   */
  extensions?: Extension[] | null | undefined

  /**
   * The point before the first character in the content.
   *
   * @see {@linkcode Point}
   *
   * @default
   *  { column: 1, line: 1, offset: 0 }
   */
  from?: Point | null | undefined
}

export type { Options as default }
