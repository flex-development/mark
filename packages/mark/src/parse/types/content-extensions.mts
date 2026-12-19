/**
 * @file Type Aliases - ContentExtensions
 * @module mark/parse/types/ContentExtensions
 */

import type {
  ConstructRecord,
  ContentType,
  ContentTypeMap
} from '@flex-development/mark/parse'

/**
 * Map, where each key is a registered {@linkcode ContentType}
 * and each value is a {@linkcode ConstructRecord}.
 *
 * Entries can be omitted, as well as contain `null` or `undefined`.
 *
 * To register custom content types, augment {@linkcode ContentTypeMap}.\
 * They will be added to this map automatically.
 */
type ContentExtensions = {
  [K in ContentType]?: ConstructRecord | null | undefined
}

export type { ContentExtensions as default }
