/**
 * @file Type Aliases - ExtensionPack
 * @module mark/tree/types/ExtensionPack
 */

import type { List } from '@flex-development/mark/core'
import type {
  CreateExtensions,
  Extension
} from '@flex-development/mark/tree'

/**
 * An extension, a factory function, or a collection containing either.\
 * The collection may also contain another extension collection.
 *
 * @see {@linkcode CreateExtensions}
 * @see {@linkcode Extension}
 * @see {@linkcode List}
 */
type ExtensionPack =
  | CreateExtensions
  | Extension
  | List<CreateExtensions | Extension | List<Extension>>

export type { ExtensionPack as default }
