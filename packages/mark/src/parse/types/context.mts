/**
 * @file Type Aliases - Context
 * @module mark/parse/types/Context
 */

import type { IfNever } from '@flex-development/mark/core'
import type { ContextMap, TokenizeContext } from '@flex-development/mark/parse'

/**
 * Union of registered tokenization contexts,
 * or {@linkcode TokenizeContext} if none are registered.
 *
 * To register custom contexts, augment {@linkcode ContextMap}.\
 * They will be added to this union automatically.
 */
type Context = IfNever<
  keyof ContextMap,
  TokenizeContext,
  ContextMap[keyof ContextMap]
>

export type { Context as default }
