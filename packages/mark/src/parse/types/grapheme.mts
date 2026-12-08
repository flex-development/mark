/**
 * @file Type Aliases - Grapheme
 * @module mark/parse/types/Grapheme
 */

import type { CodePoint } from '@flex-development/mark/parse'

/**
 * A grapheme cluster containing multiple code points.
 *
 * @see {@linkcode CodePoint}
 */
type Grapheme = readonly [CodePoint, CodePoint, ...CodePoint[]]

export type { Grapheme as default }
