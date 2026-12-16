/**
 * @file Type Aliases - TokenType
 * @module examples/docmark-util-types/interfaces/TokenType
 */

import type { TokenTypeMap } from '@flex-development/docmark-util-types'

/**
 * Union of registered token types.
 *
 * To register custom token types, augment {@linkcode TokenTypeMap}.\
 * They will be added to this union automatically.
 */
type TokenType = TokenTypeMap[keyof TokenTypeMap]

export type { TokenType as default }
