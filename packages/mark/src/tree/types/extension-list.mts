/**
 * @file Type Aliases - ExtensionList
 * @module mark/tree/types/ExtensionList
 */

import type { List } from '@flex-development/mark/core'
import type { Extension } from '@flex-development/mark/tree'

/**
 * A collection containing extensions or extension collections.
 *
 * @see {@linkcode Extension}
 * @see {@linkcode List}
 */
type ExtensionList = List<Extension | List<Extension>>

export type { ExtensionList as default }
