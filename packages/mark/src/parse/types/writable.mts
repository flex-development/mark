/**
 * @file Type Aliases - Writable
 * @module mark/parse/types/Writable
 */

import type { List } from '@flex-development/mark/core'
import type { Chunk, Code } from '@flex-development/mark/parse'

/**
 * Union of values that can occur where a slice of chunks is expected.
 *
 * @see {@linkcode Chunk}
 * @see {@linkcode Code}
 * @see {@linkcode List}
 */
type Writable = Code | List<Chunk> | string

export type { Writable as default }
