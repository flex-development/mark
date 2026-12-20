/**
 * @file combineExtensions
 * @module mark-util-combine-extensions
 */

import { splice } from '@flex-development/mark-util-chunked'
import { constants } from '@flex-development/mark-util-symbol'
import type {
  CreateExtensions,
  Extension,
  Extensions,
  NormalizedExtension
} from '@flex-development/mark/parse'
import { ok } from 'devlop'
import list from './internal/list.mts'
import merge from './internal/merge.mts'

export { combineExtensions, combineExtensions as default }

/**
 * Combine multiple extensions into one.
 *
 * Construct records and other list-valued hooks are combined by key.\
 * Settings are merged recursively when both values are plain objects.
 *
 * Nullish arguments are ignored.
 *
 * @see {@linkcode CreateExtensions}
 * @see {@linkcode Extensions}
 * @see {@linkcode NormalizedExtension}
 *
 * @template {NormalizedExtension} T
 *  The combined extension type
 *
 * @param {CreateExtensions | Extensions | null | undefined} extensions
 *  The extension, collection of extensions, or extension factory
 * @return {T}
 *  The combined extension.\
 *  If no extensions are provided, an empty object is returned.\
 *  The type parameter does not validate that the result
 *  contains any specific fields
 */
function combineExtensions<T extends NormalizedExtension>(
  extensions: CreateExtensions | Extensions | null | undefined
): T

/**
 * Combine multiple extensions into one.
 *
 * Construct records and other list-valued hooks are combined by key.\
 * Settings are merged recursively when both values are plain objects.
 *
 * Nullish arguments are ignored.
 *
 * @see {@linkcode CreateExtensions}
 * @see {@linkcode Extensions}
 * @see {@linkcode NormalizedExtension}
 *
 * @template {NormalizedExtension} T
 *  The combined extension type
 *
 * @param {(CreateExtensions | Extensions | null | undefined)[]} extensions
 *  The extensions to combine
 * @return {T}
 *  The combined extension.\
 *  If no extensions are provided, an empty object is returned.\
 *  The type parameter does not validate that the result
 *  contains any specific fields
 */
function combineExtensions<T extends NormalizedExtension>(
  ...extensions: (CreateExtensions | Extensions | null | undefined)[]
): T

/**
 * Combine multiple extensions into one.
 *
 * Construct records and other list-valued hooks are combined by key.\
 * Settings are merged recursively when both values are plain objects.
 *
 * Nullish arguments are ignored.
 *
 * @see {@linkcode CreateExtensions}
 * @see {@linkcode Extensions}
 * @see {@linkcode NormalizedExtension}
 *
 * @param {CreateExtensions | Extensions | null | undefined} extensions
 *  The extension or collection of extensions
 * @param {(CreateExtensions | Extensions | null | undefined)[]} sources
 *  The extensions to combine
 * @return {NormalizedExtension}
 *  The combined extension.\
 *  If no extensions are provided, an empty object is returned
 */
function combineExtensions(
  extensions: CreateExtensions | Extensions | null | undefined,
  ...sources: (CreateExtensions | Extensions | null | undefined)[]
): NormalizedExtension {
  /**
   * The combined extension.
   *
   * @const {NormalizedExtension} all
   */
  const all: NormalizedExtension = {}

  /**
   * The index of the current extension.
   *
   * @var {number} index
   */
  let index: number = -1

  // normalize the list of syntax extensions.
  extensions = [extensions, ...sources].filter(s => !!s).flatMap(extension => {
    if (typeof extension === 'function') extension = extension()
    return list(extension)
  })

  // merge extensions into `all`.
  while (++index < extensions.length) {
    /**
     * The current extension.
     *
     * @const {Extension | undefined} extension
     */
    const extension: Extension | undefined = (extensions as Extension[])[index]

    /**
     * The current hook name.
     *
     * @var {keyof Extension} hook
     */
    let hook: keyof Extension

    ok(extension, 'expected `extension`')

    for (hook in extension) {
      // merge `settings` fields as objects.
      if (hook === constants.extensionFieldSettings) {
        all[hook] = merge(all[hook], extension[hook])
        continue
      }

      /**
       * The field value of the combined extension.
       *
       * @const {Record<string, any> | undefined} maybe
       */
      const maybe: Record<string, any> | undefined =
        Object.hasOwnProperty.call(all, hook) ? all[hook] : undefined

      /**
       * The current top-level extension field value.
       *
       * @const {Record<string, any>} left
       */
      const left: Record<string, any> = maybe ?? (all[hook] = {})

      /**
       * The incoming top-level extension field value.
       *
       * @const {Record<string, any> | null | undefined} right
       */
      const right: Record<string, any> | null | undefined = extension[hook]

      if (right) {
        /**
         * The current extension field key.
         *
         * @var {string} key
         */
        let key: string

        for (key in right) {
          if (!Object.hasOwnProperty.call(left, key)) left[key] = []
          lists(list(left[key]), list(right[key] ?? []))
        }
      }
    }
  }

  return all
}

/**
 * Merge `list` into `existing` (both lists of constructs, partial constructs,
 * or character codes).
 *
 * > 👉 **Note**: Mutates `existing`.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {unknown[]} existing
 *  The list to merge into
 * @param {unknown[]} list
 *  The list to merge
 * @return {undefined}
 */
function lists(
  this: void,
  existing: unknown[],
  list: unknown[]
): undefined {
  /**
   * The items to inject into the existing list.
   *
   * @const {unknown[]} before
   */
  const before: unknown[] = []

  /**
   * The current index in the merge list.
   *
   * @var {number} index
   */
  let index: number = -1

  while (++index < list.length) {
    /**
     * The list to push into.
     *
     * @const {unknown[]} target
     */
    let target: unknown[]

    // @ts-expect-error might be a construct.
    target = list[index]!.add === constants.addConstructAfter
      ? existing
      : before

    // add to the target list.
    target.push(list[index])
  }

  return void splice(existing, 0, 0, before)
}
