/**
 * @file unicodeLetter
 * @module mark-util-character/lib/unicodeLetter
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import checker from './checker.mts'

/**
 * Check whether a character code represents a Unicode letter.
 *
 * A ***Unicode letter*** is a character in one of the following categories:
 *
 * - `Ll` (Letter, Lowercase)
 * - `Lm` (Letter, Modifier)
 * - `Lo` (Letter, Other)
 * - `Lt` (Letter, Titlecase)
 * - `Lu` (Letter, Uppercase)
 *
 * @see {@linkcode CodeCheck}
 * @see https://www.compart.com/en/unicode/category/Ll
 * @see https://www.compart.com/en/unicode/category/Lm
 * @see https://www.compart.com/en/unicode/category/Lo
 * @see https://www.compart.com/en/unicode/category/Lt
 * @see https://www.compart.com/en/unicode/category/Lu
 *
 * @this {void}
 *
 * @param {unknown} code
 *  The character code to check
 * @return {boolean}
 *  Whether the character code matches
 */
const unicodeLetter: CodeCheck = checker(/\p{L}/u)

export default unicodeLetter
