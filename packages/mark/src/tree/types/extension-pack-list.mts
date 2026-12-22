/**
 * @file Type Aliases - ExtensionPackList
 * @module mark/tree/types/ExtensionPackList
 */

import type { List } from '@flex-development/mark/core'
import type { ExtensionPack } from '@flex-development/mark/tree'

/**
 * A collection of extension packs.
 *
 * @see {@linkcode ExtensionPack}
 * @see {@linkcode List}
 */
type ExtensionPackList = List<ExtensionPack>

export type { ExtensionPackList as default }
