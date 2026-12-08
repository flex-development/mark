/**
 * @file unicodeMark
 * @module mark-util-character/lib/unicodeMark
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import checker from './checker.mts'

/**
 * Check whether a character code represents a Unicode mark.
 *
 * A ***Unicode mark*** is a character in one of the following categories:
 *
 * - `Mc` (Mark, Spacing Combining)
 * - `Me` (Mark, Enclosing)
 * - `Mn` (Mark, Nonspacing)
 *
 * @see {@linkcode CodeCheck}
 * @see https://www.compart.com/en/unicode/category/Mc
 * @see https://www.compart.com/en/unicode/category/Me
 * @see https://www.compart.com/en/unicode/category/Mn
 *
 * @this {void}
 *
 * @param {unknown} code
 *  The character code to check
 * @return {boolean}
 *  Whether the character code matches
 */
const unicodeMark: CodeCheck = checker(/\p{M}/u)

export default unicodeMark
