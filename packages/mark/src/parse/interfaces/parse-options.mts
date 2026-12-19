/**
 * @file Interfaces - ParseOptions
 * @module mark/parse/interfaces/ParseOptions
 */

import type { Extensions, Point } from '@flex-development/mark/parse'

/**
 * Configuration object defining how to parse.
 *
 * This interface can be augmented to register custom fields.
 *
 * @example
 *  declare module '@flex-development/mark/parse' {
 *    interface ParseOptions {
 *      noglobstar?: boolean | null | undefined
 *    }
 *  }
 */
interface ParseOptions {
  /**
   * The syntax extension, or the list of syntax extensions.
   *
   * @see {@linkcode Extensions}
   */
  extensions?: Extensions | null | undefined

  /**
   * The point before the first character in the content.
   *
   * @see {@linkcode Point}
   */
  from?: Point | null | undefined
}

export type { ParseOptions as default }
