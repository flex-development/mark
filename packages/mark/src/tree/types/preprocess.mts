/**
 * @file Type Aliases - Preprocess
 * @module mark/tree/types/Preprocess
 */

import type { Event } from '@flex-development/mark/parse'
import type { Context, Tree } from '@flex-development/mark/tree'

/**
 * Prepare `events` and the initial `tree` before handling events.
 *
 * This hook can inspect or mutate `events`, initialize compiler data,
 * or manipulate the initial `tree` before event handlers run.
 *
 * @see {@linkcode Context}
 * @see {@linkcode Event}
 * @see {@linkcode Tree}
 *
 * @this {Context}
 *
 * @param {Event[]} events
 *  The current list of events
 * @param {Tree} tree
 *  The current syntax tree
 * @return {null | undefined | void}
 *  Nothing
 */
type Preprocess = (
  this: Context,
  events: Event[],
  tree: Tree
) => null | undefined | void

export type { Preprocess as default }
