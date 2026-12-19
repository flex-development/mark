/**
 * @file Type Aliases - List
 * @module mark/core/types/List
 */

/**
 * A readonly array or set.
 *
 * @template {any} [T=unknown]
 *  The list item type
 */
type List<T = unknown> = ReadonlySet<T> | readonly T[]

export type { List as default }
