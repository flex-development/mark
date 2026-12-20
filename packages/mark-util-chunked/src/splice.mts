/**
 * @file splice
 * @module mark-util-chunked/splice
 */

import { constants } from '@flex-development/mark-util-symbol'
import type { List, Numeric } from '@flex-development/mark/core'

/**
 * Like {@linkcode Array.splice}, but smarter.
 * Large insertions are split into batches to avoid exceeding the engine's
 * function argument limit.
 *
 * Remove items from `list` and, if necessary, insert new `items` in their
 * place, returning the removed items.
 *
 * Numeric strings are converted to numbers.\
 * Indices and removal counts follow native splice semantics.
 *
 * > 👉 **Note**: {@linkcode Array.splice} takes all items to be inserted as
 * > individual arguments.\
 * > This causes a stack overflow in V8 when trying to insert a large number of
 * > items (i.e. 100k).
 *
 * @see {@linkcode Numeric}
 * @see {@linkcode List}
 *
 * @template {any} T
 *  The list item type
 *
 * @this {void}
 *
 * @param {T[]} list
 *  The list to operate on
 * @param {Numeric | number} start
 *  The index in `list` to remove and/or insert items at (can be negative)
 * @param {Numeric | number} remove
 *  The number of items to remove
 * @param {List<T> | null | undefined} [items]
 *  The items to insert into `list`
 * @return {T[]}
 *  The list of removed items
 */
function splice<T>(
  this: void,
  list: T[],
  start: Numeric | number,
  remove: Numeric | number,
  items?: List<T> | null | undefined
): T[] {
  // normalize insertion items and snapshot aliased arrays.
  if (!Array.isArray(items) || items === list) {
    items = [...items ?? []]
  }

  // normalize start index.
  start = Math.trunc(+start) || 0

  // resolve negative indices and clamp `start` to the bounds of `list`.
  start = start < 0
    ? Math.max(list.length + start, 0)
    : Math.min(start, list.length)

  // normalize removal count.
  remove = Math.max(+remove, 0)

  // insert items without batching when possible.
  if (items.length < constants.v8MaxSafeChunkSize) {
    return list.splice(start, remove, ...items)
  }

  /**
   * The list of removed items.
   *
   * @const {T[]} removed
   */
  const removed: T[] = list.splice(start, remove)

  /**
   * The index of the first item in the current batch.
   *
   * @var {number} k
   */
  let k: number = 0

  // insert items in batches.
  while (k < items.length) {
    list.splice(start, 0, ...items.slice(k, k + constants.v8MaxSafeChunkSize))
    k += constants.v8MaxSafeChunkSize
    start += constants.v8MaxSafeChunkSize
  }

  return removed
}

export default splice
