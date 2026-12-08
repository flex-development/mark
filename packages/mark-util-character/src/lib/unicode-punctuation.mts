/**
 * @file unicodePunctuation
 * @module mark-util-character/lib/unicodePunctuation
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import checker from './checker.mts'

/**
 * Check whether a character code represents a Unicode punctuation mark.
 *
 * A ***Unicode punctuation*** mark is a character in one of the following
 * categories:
 *
 * - `Pc` (Punctuation, Connector)
 * - `Pd` (Punctuation, Dash)
 * - `Pe` (Punctuation, Close)
 * - `Pf` (Punctuation, Final quote)
 * - `Pi` (Punctuation, Initial quote)
 * - `Po` (Punctuation, Other)
 * - `Ps` (Punctuation, Open)
 *
 * @see {@linkcode CodeCheck}
 * @see https://www.compart.com/en/unicode/category/Pc
 * @see https://www.compart.com/en/unicode/category/Pd
 * @see https://www.compart.com/en/unicode/category/Pe
 * @see https://www.compart.com/en/unicode/category/Pf
 * @see https://www.compart.com/en/unicode/category/Pi
 * @see https://www.compart.com/en/unicode/category/Po
 * @see https://www.compart.com/en/unicode/category/Ps
 *
 * @this {void}
 *
 * @param {unknown} code
 *  The character code to check
 * @return {boolean}
 *  Whether the character code matches
 */
const unicodePunctuation: CodeCheck = checker(/\p{P}/u)

export default unicodePunctuation
