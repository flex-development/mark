/**
 * @file Type Aliases - Extensions
 * @module mark/ast/types/Extensions
 */

import type {
  ExtensionPack,
  ExtensionPackList
} from '@flex-development/mark/ast'

/**
 * An extension pack or a collection of extension packs.
 *
 * @see {@linkcode ExtensionPackList}
 * @see {@linkcode ExtensionPack}
 */
type Extensions = ExtensionPack | ExtensionPackList

export type { Extensions as default }
