/**
 * @file unicodeNumber
 * @module mark-util-character/lib/unicodeNumber
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import checker from './checker.mts'

/**
 * Check whether a character code represents a Unicode number.
 *
 * A ***Unicode number*** is a character in one of the following categories:
 *
 * - `Nd` (Number, Decimal)
 * - `Nl` (Number, Letter)
 * - `No` (Number, Other)
 *
 * @see {@linkcode CodeCheck}
 * @see https://www.compart.com/en/unicode/category/Nd
 * @see https://www.compart.com/en/unicode/category/Nl
 * @see https://www.compart.com/en/unicode/category/No
 *
 * @this {void}
 *
 * @param {unknown} code
 *  The character code to check
 * @return {boolean}
 *  Whether the character code matches
 */
const unicodeNumber: CodeCheck = checker(/\p{N}/u)

export default unicodeNumber
