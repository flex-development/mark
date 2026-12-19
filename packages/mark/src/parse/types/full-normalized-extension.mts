/**
 * @file Type Aliases - FullNormalizedExtension
 * @module mark/parse/types/FullNormalizedExtension
 */

import type { Extension } from '@flex-development/mark/parse'

/**
 * A fully normalized syntax extension.
 *
 * All top-level properties of {@linkcode Extension} are required,
 * and `null` and `undefined` are excluded from their value types.
 */
type FullNormalizedExtension = {
  [K in keyof Extension]-?: Exclude<Extension[K], null | undefined>
}

export type { FullNormalizedExtension as default }
