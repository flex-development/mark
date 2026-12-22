/**
 * @file Type Aliases - ReturnHandle
 * @module mark-parser/types/ReturnHandle
 */

import type { Info } from '@flex-development/mark-parser'
import type { Construct } from '@flex-development/mark/parse'

/**
 * Handle a successful construct.
 *
 * @see {@linkcode Construct}
 * @see {@linkcode Info}
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Construct} construct
 *  The successful construct
 * @param {Info} info
 *  The tokenizer state stored before trying the construct
 * @return {undefined}
 */
type ReturnHandle = (this: void, construct: Construct, info: Info) => undefined

export type { ReturnHandle as default }
