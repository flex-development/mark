/**
 * @file Type Aliases - Context
 * @module mark/tree/types/Context
 */

import type { IfNever } from '@flex-development/mark/core'
import type { CompileContext, ContextMap } from '@flex-development/mark/tree'

/**
 * Union of registered compilation contexts,
 * or {@linkcode CompileContext} if none are registered.
 *
 * To register custom contexts, augment {@linkcode ContextMap}.\
 * They will be added to this union automatically.
 */
type Context = IfNever<
  keyof ContextMap,
  CompileContext,
  ContextMap[keyof ContextMap]
>

export type { Context as default }
