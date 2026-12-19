/**
 * @file Type Aliases - Buffer
 * @module mark/ast/types/Buffer
 */

import type { Context, Resume } from '@flex-development/mark/ast'

/**
 * Start capturing output into a temporary node.
 *
 * Captured nodes can later be serialized with {@linkcode Resume}.
 *
 * @see {@linkcode Context}
 *
 * @this {Context}
 *
 * @return {undefined}
 */
type Buffer = (this: Context) => undefined

export type { Buffer as default }
