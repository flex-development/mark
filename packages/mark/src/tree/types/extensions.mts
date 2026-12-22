/**
 * @file Type Aliases - Extensions
 * @module mark/tree/types/Extensions
 */

import type {
  ExtensionPack,
  ExtensionPackList
} from '@flex-development/mark/tree'

/**
 * An extension pack or a collection of extension packs.
 *
 * @see {@linkcode ExtensionPackList}
 * @see {@linkcode ExtensionPack}
 */
type Extensions = ExtensionPack | ExtensionPackList

export type { Extensions as default }
