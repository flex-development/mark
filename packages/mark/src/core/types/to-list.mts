/**
 * @file Type Aliases - ToList
 * @module mark/core/types/ToList
 */

import type { IfNever, List } from '@flex-development/mark/core'

/**
 * Normalize `T` to an array or tuple type.
 *
 * - `never` becomes `[]`
 * - `any` becomes `any[]`
 * - array and tuple types are preserved
 * - set types become arrays of their item types
 * - other types become arrays of themselves
 *
 * For union types, normalization is applied to each member.
 *
 * @see {@linkcode List}
 *
 * @example
 *  type X = ToList<never> // []
 * @example
 *  type X = ToList<any> // any[]
 * @example
 *  type X = ToList<string> // string[]
 * @example
 *  type X = ToList<readonly [1, 2]> // readonly [1, 2]
 * @example
 *  type X = ToList<ReadonlySet<string>> // string[]
 * @example
 *  type X = ToList<string | number> // string[] | number[]
 *
 * @template {any} T
 *  The type to normalize
 */
type ToList<T> = IfNever<
  T,
  [],
  // dprint-ignore start
  0 extends T & 1
    ? T[]
    : [T] extends [never]
      ? []
      : T extends List
        ? T extends ReadonlySet<infer U>
          ? U[]
          : T
        : T[] // dprint-ignore end
>

export type { ToList as default }
