/**
 * @file unicodeWhitespace
 * @module mark-util-character/lib/unicodeWhitespace
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import checker from './checker.mts'
import type unicodeLineEnding from './unicode-line-ending.mts'

/**
 * Check whether a character code represents Unicode whitespace.
 *
 * A ***Unicode whitespace*** is a character in the Unicode `Zs` (Separator,
 * Space) category, a {@linkcode unicodeLineEnding}, or one of the following:
 *
 * - `U+0009` CHARACTER TABULATION (`HT`)
 *
 * @see {@linkcode CodeCheck}
 * @see https://www.compart.com/en/unicode/category/Zs
 *
 * @this {void}
 *
 * @param {unknown} code
 *  The character code to check
 * @return {boolean}
 *  Whether the character code matches
 */
const unicodeWhitespace: CodeCheck = checker(/\p{White_Space}/u)

export default unicodeWhitespace
