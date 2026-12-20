/**
 * @file unicodeWhitespace
 * @module mark-util-character/lib/unicodeWhitespace
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import checker from './checker.mts'

/**
 * Check whether a character code is Unicode whitespace.
 *
 * Matches characters with the Unicode `White_Space` property.
 *
 * > 👉 **Note**: This check operates on raw Unicode code points,
 * > **not** normalized stream codes.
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
