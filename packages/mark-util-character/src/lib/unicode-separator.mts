/**
 * @file unicodeSeparator
 * @module mark-util-character/lib/unicodeSeparator
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import checker from './checker.mts'

/**
 * Check whether a character code represents a Unicode separator.
 *
 * A ***Unicode separator*** is a character in one of the following categories:
 *
 * - `Zl` (Separator, Line)
 * - `Zp` (Separator, Paragraph)
 * - `Zs` (Separator, Space)
 *
 * @see {@linkcode CodeCheck}
 * @see https://www.compart.com/en/unicode/category/Zl
 * @see https://www.compart.com/en/unicode/category/Zp
 * @see https://www.compart.com/en/unicode/category/Zs
 *
 * @this {void}
 *
 * @param {unknown} code
 *  The character code to check
 * @return {boolean}
 *  Whether the character code matches
 */
const unicodeSeparator: CodeCheck = checker(/\p{Z}/u)

export default unicodeSeparator
