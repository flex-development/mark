/**
 * @file Type Aliases - Enterer
 * @module mark-compiler/compile/types/Enterer
 */

import type { CompileValue, Context } from '@flex-development/mark/compile'
import type { Token } from '@flex-development/mark/parse'

/**
 * Enter a compilation value.
 *
 * > 👉 **Note**: Neither `value` nor its corresponding `token` have been added
 * > to their respective stacks yet.
 *
 * @see {@linkcode CompileValue}
 * @see {@linkcode Context}
 * @see {@linkcode Token}
 *
 * @this {Context}
 *
 * @param {CompileValue} value
 *  The compilation value
 * @param {Token} token
 *  The token associated with `value`
 * @return {undefined}
 */
type Enterer = (this: Context, value: CompileValue, token: Token) => undefined

export type { Enterer as default }
