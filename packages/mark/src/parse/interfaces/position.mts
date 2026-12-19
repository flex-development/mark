/**
 * @file Interfaces - Position
 * @module mark/parse/interfaces/Position
 */

import type { Place } from '@flex-development/mark/parse'

/**
 * Range between two points in a source file.
 *
 * The start of the range is inclusive, and the end is exclusive.\
 * An empty range has matching start and end locations.
 */
interface Position {
  /**
   * The place immediately following the last character code in the range.
   *
   * @see {@linkcode Place}
   */
  end: Place

  /**
   * The place at which the range starts.
   *
   * @see {@linkcode Place}
   */
  start: Place
}

export type { Position as default }
