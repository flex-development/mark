/**
 * @file Type Aliases - Event
 * @module mark/parse/types/Event
 */

import type {
  Context,
  EventType,
  Token,
  TokenType
} from '@flex-development/mark/parse'

/**
 * The start or end of a token amongst other events.
 *
 * An event contains its type (`enter` or `exit`), the associated token,
 * and the tokenization context.
 *
 * Tokens can "contain" other tokens, even if they're stored in a linked list,
 * by `enter`ing before and `exit`ing after them.\
 * A containing token is entered before its contained tokens and exited after
 * them.
 *
 * @see {@linkcode Context}
 * @see {@linkcode EventType}
 * @see {@linkcode TokenType}
 * @see {@linkcode Token}
 *
 * @template {TokenType} [T=TokenType]
 *  The token type
 */
type Event<T extends TokenType = TokenType> = [
  event: EventType,
  token: Token<T>,
  context: Context
]

export type { Event as default }
