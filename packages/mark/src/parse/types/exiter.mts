/**
 * @file Type Aliases - Exiter
 * @module mark/parse/types/Exiter
 */

import type {
  Context,
  Effectors,
  State,
  Tokenizer
} from '@flex-development/mark/parse'

/**
 * The final hook to run when a container must be closed.
 *
 * > 👉 **Note**: Like a {@linkcode Tokenizer},
 * > but does not accept `ok` or `nok` or return a {@linkcode State}.
 *
 * @see {@linkcode Context}
 * @see {@linkcode Effectors}
 *
 * @this {Context}
 *
 * @param {Effectors} effects
 *  The context object used to transition the state machine
 * @return {undefined}
 */
type Exiter = (this: Context, effects: Effectors) => undefined

export type { Exiter as default }
