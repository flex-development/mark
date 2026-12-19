/**
 * @file Interfaces - Place
 * @module mark/parse/interfaces/Place
 */

import type { Point } from '@flex-development/mark/parse'

/**
 * A location in the source content (`line`/`column`/`offset`)
 * and chunk (`_index`, `_bufferIndex`, `_graphIndex`).
 *
 * @see {@linkcode Point}
 *
 * @extends {Point}
 */
interface Place extends Point {
  /**
   * The position in a string chunk (`0`-indexed integer),
   * or `-1` when pointing to a grapheme or numeric chunk.
   */
  _bufferIndex: number

  /**
   * The position in a grapheme chunk (`0`-indexed integer),
   * or `-1` when pointing to a numeric or string chunk.
   */
  _graphIndex: number

  /**
   * The position in a list of chunks (`0`-indexed integer).
   */
  _index: number
}

export type { Place as default }
