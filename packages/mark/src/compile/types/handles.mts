/**
 * @file Type Aliases - Handles
 * @module mark/compile/types/Handles
 */

import type { Handle } from '@flex-development/mark/compile'
import type { TokenType } from '@flex-development/mark/parse'

/**
 * Record, where each key is a {@linkcode TokenType}
 * and each value is a {@linkcode Handle}.
 *
 * A handler is optional for each token type.\
 * Each handler receives a token of the type corresponding to its key.
 */
type Handles = { [K in TokenType]?: Handle<K> | null | undefined }

export type { Handles as default }
