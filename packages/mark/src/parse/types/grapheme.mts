/**
 * @file Type Aliases - Grapheme
 * @module mark/parse/types/Grapheme
 */

import type { CodePoint } from '@flex-development/mark/parse'

/**
 * A grapheme cluster containing two or more {@linkcode CodePoint}s.
 */
type Grapheme = readonly [CodePoint, CodePoint, ...CodePoint[]]

export type { Grapheme as default }
