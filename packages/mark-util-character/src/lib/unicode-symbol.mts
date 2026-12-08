/**
 * @file unicodeSymbol
 * @module mark-util-character/lib/unicodeSymbol
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import checker from './checker.mts'

/**
 * Check whether a character code represents a Unicode symbol.
 *
 * A ***Unicode symbol*** is a character in one of the following categories:
 *
 * - `Sc` (Symbol, Currency)
 * - `Sk` (Symbol, Modifier)
 * - `Sm` (Symbol, Math)
 * - `So` (Symbol, Other)
 *
 * @see {@linkcode CodeCheck}
 * @see https://www.compart.com/en/unicode/category/Sc
 * @see https://www.compart.com/en/unicode/category/Sk
 * @see https://www.compart.com/en/unicode/category/Sm
 * @see https://www.compart.com/en/unicode/category/So
 *
 * @this {void}
 *
 * @param {unknown} code
 *  The character code to check
 * @return {boolean}
 *  Whether the character code matches
 */
const unicodeSymbol: CodeCheck = checker(/\p{S}/u)

export default unicodeSymbol
