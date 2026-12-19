/**
 * @file Type Aliases - InitialContent
 * @module mark/parse/types/InitialContent
 */

import type {
  ContentType,
  ContentTypeMap,
  InitialConstruct
} from '@flex-development/mark/parse'

/**
 * Map, where each key is a registered {@linkcode ContentType}
 * and each value is an {@linkcode InitialConstruct}.
 *
 * To register custom content types, augment {@linkcode ContentTypeMap}.\
 * They will be added to this map automatically.
 */
type InitialContent = { [K in ContentType]: InitialConstruct }

export type { InitialContent as default }
