/**
 * @file Type Aliases - Initializer
 * @module mark/parse/types/Initializer
 */

import type {
  Context,
  Effectors,
  State,
  Tokenizer
} from '@flex-development/mark/parse'

/**
 * Set up an initial state machine.
 *
 * > 👉 **Note**: Like a {@linkcode Tokenizer}, but without `ok` and `nok`.
 *
 * @see {@linkcode Context}
 * @see {@linkcode Effectors}
 * @see {@linkcode State}
 *
 * @this {Context}
 *
 * @param {Effectors} effects
 *  The context object used to transition the state machine
 * @return {State}
 *  The initial state
 */
type Initializer = (this: Context, effects: Effectors) => State

export type { Initializer as default }
