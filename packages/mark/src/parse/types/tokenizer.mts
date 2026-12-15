/**
 * @file Type Aliases - Tokenizer
 * @module mark/parse/types/Tokenizer
 */

import type {
  Context,
  Effectors,
  State
} from '@flex-development/mark/parse'

/**
 * Set up a state machine to handle character codes streaming in.
 *
 * @see {@linkcode Context}
 * @see {@linkcode Effectors}
 * @see {@linkcode State}
 *
 * @this {Context}
 *
 * @param {Effectors} effects
 *  The context object used to transition the state machine
 * @param {State} ok
 *  The successful tokenization state
 * @param {State} nok
 *  The failed tokenization state
 * @return {State}
 *  The initial state
 */
type Tokenizer = (
  this: Context,
  effects: Effectors,
  ok: State,
  nok: State
) => State

export type { Tokenizer as default }
