/**
 * @file Interfaces - ContextMap
 * @module mark/parse/interfaces/ContextMap
 */

import type {
  Context,
  TokenizeContext
} from '@flex-development/mark/parse'

/**
 * Registry of tokenization contexts.
 *
 * When this registry is empty, {@linkcode Context} resolves to
 * {@linkcode TokenizeContext}.\
 * Otherwise, it resolves to a union of the registered context types.
 *
 * This interface can be augmented to register custom contexts.\
 * Libraries extending `mark` must register the context they create.
 *
 * @example
 *  declare module '@flex-development/mark/parse' {
 *    interface ContextMap {
 *      docmark: docmark.TokenizeContext
 *    }
 *  }
 */
interface ContextMap {}

export type { ContextMap as default }
