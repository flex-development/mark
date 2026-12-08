/**
 * @file Interfaces - Options
 * @module examples/splat/parse/interfaces/Options
 */

import type { List } from '@flex-development/mark/core'
import type { ConstructName, Point } from '@flex-development/mark/parse'

/**
 * Options used for parsing glob patterns.
 */
interface Options {
  /**
   * The list of constructs to disable.
   *
   * Constructs that can be disabled include:
   *
   * - `bracketExpression`
   * - `bracketNegation`
   * - `characterClass`
   * - `collatingSymbol`
   * - `equivalenceClass`
   * - `patternNegation`
   * - `rangeExpression`
   *
   * @see {@linkcode ConstructName}
   * @see {@linkcode List}
   */
  disable?: List<ConstructName> | null | undefined

  /**
   * The point before the first character in the pattern.
   *
   * @see {@linkcode Point}
   *
   * @default
   *  { column: 1, line: 1, offset: 0 }
   */
  from?: Point | null | undefined

  /**
   * Whether to disable support for globstars (`**`).
   */
  noglobstar?: boolean | null | undefined

  /**
   * Whether to enable POSIX-specific pattern matching features.
   *
   * Enables:
   *
   * - exclamation marks (`!`) as bracket negation markers
   * - character classes
   * - collating symbols
   * - equivalence classes
   *
   * Constructs explicitly disabled via {@linkcode disable} remain disabled.
   */
  posix?: boolean | null | undefined
}

export type { Options as default }
