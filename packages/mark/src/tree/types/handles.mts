/**
 * @file Type Aliases - Handles
 * @module mark/tree/types/Handles
 */

import type { TokenType } from '@flex-development/mark/parse'
import type { Handle } from '@flex-development/mark/tree'

/**
 * Record, where each key is a {@linkcode TokenType}
 * and each value is a {@linkcode Handle}.
 *
 * A handler is optional for each token type.\
 * Each handler receives a token of the type corresponding to its key.
 */
type Handles = { [K in TokenType]?: Handle<K> | null | undefined }

export type { Handles as default }
