/**
 * @file Type Aliases - Writable
 * @module mark/parse/types/Writable
 */

import type { List } from '@flex-development/mark/core'
import type { Chunk, Code, Grapheme } from '@flex-development/mark/parse'

/**
 * Content that can be written to a tokenizer.
 *
 * A character code, string, or collection of chunks.\
 * Individual {@linkcode Grapheme}s cannot be written.
 *
 * @see {@linkcode Chunk}
 * @see {@linkcode Code}
 * @see {@linkcode List}
 */
type Writable = Code | List<Chunk> | string

export type { Writable as default }
