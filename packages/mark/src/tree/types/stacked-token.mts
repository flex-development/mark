/**
 * @file Type Aliases - StackedToken
 * @module mark/tree/types/StackedToken
 */

import type { Token } from '@flex-development/mark/parse'
import type { OnEnterError } from '@flex-development/mark/tree'

/**
 * Tuple where the first value is an open {@linkcode Token}, and the final value
 * is an optional error handler to use if the token isn't closed properly.
 *
 * @see {@linkcode OnEnterError}
 */
type StackedToken = [token: Token, handler: OnEnterError | null | undefined]

export type { StackedToken as default }
