/**
 * @file Type Aliases - Resolver
 * @module mark/parse/types/Resolver
 */

import type {
  Construct,
  Context,
  Event,
  Tokenizer
} from '@flex-development/mark/parse'

/**
 * Handle events coming from a {@linkcode Tokenizer}.
 *
 * @see {@linkcode Construct.tokenize}
 * @see {@linkcode Context}
 * @see {@linkcode Event}
 *
 * @this {void}
 *
 * @param {Event[]} events
 *  The current list of events
 * @param {Context} context
 *  The tokenization context
 * @return {Event[]}
 *  The list of resolved events
 */
type Resolver = (this: void, events: Event[], context: Context) => Event[]

export type { Resolver as default }
