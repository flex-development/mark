/**
 * @file Interfaces - ContextMap
 * @module mark/compile/interfaces/ContextMap
 */

import type { CompileContext, Context } from '@flex-development/mark/compile'

/**
 * Registry of compilation contexts.
 *
 * When no contexts are registered, {@linkcode Context}
 * defaults to {@linkcode CompileContext}.\
 * Otherwise, it is the union of registered compilation contexts.
 *
 * This interface can be augmented to register custom contexts.\
 * Libraries extending `mark` must register the context they create.
 *
 * @example
 *  declare module '@flex-development/mark/compile' {
 *    interface ContextMap {
 *      docast: docast.CompileContext
 *    }
 *  }
 */
interface ContextMap {}

export type { ContextMap as default }
