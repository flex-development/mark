/**
 * @file Interfaces - ParseContext
 * @module mark/parse/interfaces/ParseContext
 */

import type {
  FullNormalizedExtension,
  Parsers
} from '@flex-development/mark/parse'

/**
 * Context object to assist with parsing.
 *
 * The context object contains functions for creating tokenization contexts for
 * registered content types, as well as the full, normalized syntax extension
 * used during tokenization.
 *
 * This interface can be augmented to register custom fields.
 *
 * @example
 *  declare module '@flex-development/mark/parse' {
 *    interface ParseContext {
 *      lazy: Record<number, boolean>
 *    }
 *  }
 *
 * @see {@linkcode Parsers}
 *
 * @extends {Parsers}
 */
interface ParseContext extends Parsers {
  /**
   * The fully normalized syntax extension.
   *
   * @see {@linkcode FullNormalizedExtension}
   */
  constructs: FullNormalizedExtension
}

export type { ParseContext as default }
