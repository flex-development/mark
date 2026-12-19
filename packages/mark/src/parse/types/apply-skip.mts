/**
 * @file Type Aliases - ApplySkip
 * @module mark/parse/types/ApplySkip
 */

import type { Code } from '@flex-development/mark/parse'

/**
 * Apply a registered skip point to the current place, if applicable.
 *
 * @see {@linkcode Code}
 *
 * @this {void}
 *
 * @param {Code | undefined} [code]
 *  The character code being consumed
 * @return {undefined}
 */
type ApplySkip = (this: void, code?: Code | undefined) => undefined

export type { ApplySkip as default }
