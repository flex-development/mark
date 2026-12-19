/**
 * @file Type Aliases - Consume
 * @module mark/parse/types/Consume
 */

import type { Code } from '@flex-development/mark/parse'

/**
 * Consume a character `code` and advance to the next.
 *
 * @see {@linkcode Code}
 *
 * @this {void}
 *
 * @param {Code} code
 *  The character code to consume
 * @return {undefined}
 */
type Consume = (this: void, code: Code) => undefined

export type { Consume as default }
