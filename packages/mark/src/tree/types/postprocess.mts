/**
 * @file Type Aliases - Postprocess
 * @module mark/tree/types/Postprocess
 */

import type { Event } from '@flex-development/mark/parse'
import type { Context, Transform, Tree } from '@flex-development/mark/tree'

/**
 * Handle the syntax `tree` after handling events,
 * but before {@linkcode Transform}s are applied.
 *
 * This hook can inspect or manipulate `tree` and `events`, as well as access
 * data tracked during compilation.
 *
 * @see {@linkcode Context}
 * @see {@linkcode Event}
 * @see {@linkcode Tree}
 *
 * @this {Context}
 *
 * @param {Tree} tree
 *  The syntax tree
 * @param {Event[]} events
 *  The list of events
 * @return {null | undefined | void}
 *  Nothing
 */
type Postprocess = (
  this: Context,
  tree: Tree,
  events: Event[]
) => null | undefined | void

export type { Postprocess as default }
