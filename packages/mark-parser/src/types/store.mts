/**
 * @file Type Aliases - Store
 * @module mark-parser/types/Store
 */

import type { Info } from '@flex-development/mark-parser'

/**
 * Store tokenizer state.
 *
 * The default implementation captures the tokenizer's current place, code,
 * previous code, current construct, container state, event count, and open
 * token stack.
 * Restore hooks allow extensions to manage their own state.
 *
 * This is a tokenizer checkpoint, not a deep snapshot of all custom context or
 * token fields.
 *
 * @see {@linkcode Info}
 *
 * @this {void}
 *
 * @return {Info}
 *  The stored tokenizer state
 */
type Store = (this: void) => Info

export type { Store as default }
