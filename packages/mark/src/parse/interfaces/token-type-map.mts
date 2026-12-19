/**
 * @file Interfaces - TokenTypeMap
 * @module mark/parse/interfaces/TokenTypeMap
 */

import type { TokenType } from '@flex-development/mark/parse'

/**
 * Registry of token types.
 *
 * When this registry is empty, {@linkcode TokenType} defaults to `string`. \
 * Otherwise, it resolves to a union of the registered token types.
 *
 * This interface can be augmented to register custom token types.\
 * Libraries extending `mark` must register their token types.
 *
 * @example
 *  declare module '@flex-development/mark/parse' {
 *    interface TokenTypeMap {
 *      whitespace: tt.whitespace
 *    }
 *  }
 */
interface TokenTypeMap {}

export type { TokenTypeMap as default }
