/**
 * @file Type Aliases - ConstructPack
 * @module mark/parse/types/ConstructPack
 */

import type { Construct } from '@flex-development/mark/parse'

/**
 * A single construct or a writable array of constructs.
 *
 * @see {@linkcode Construct}
 */
type ConstructPack = Construct | Construct[]

export type { ConstructPack as default }
