/**
 * @file unicodeLineEnding
 * @module mark-util-character/lib/unicodeLineEnding
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import checker from './checker.mts'

/**
 * Check whether a character code is a Unicode line ending.
 *
 * A ***Unicode line ending*** is one of the following characters:
 *
 * - `U+000A` LINE FEED (`LF`)
 * - `U+000B` LINE TABULATION (`VT`)
 * - `U+000C` FORM FEED (`FF`)
 * - `U+000D` CARRIAGE RETURN (`CR`)
 * - `U+0085` NEXT LINE (`NEL`)
 * - `U+2028` LINE SEPARATOR
 * - `U+2029` PARAGRAPH SEPARATOR
 *
 * > 👉 **Note**: This check operates on raw Unicode code points,
 * > **not** normalized stream codes.
 *
 * @see {@linkcode CodeCheck}
 * @see https://www.compart.com/en/unicode/U+000A
 * @see https://www.compart.com/en/unicode/U+000B
 * @see https://www.compart.com/en/unicode/U+000C
 * @see https://www.compart.com/en/unicode/U+000D
 * @see https://www.compart.com/en/unicode/U+0085
 * @see https://www.compart.com/en/unicode/U+2028
 * @see https://www.compart.com/en/unicode/U+2029
 *
 * @this {void}
 *
 * @param {unknown} code
 *  The character code to check
 * @return {boolean}
 *  Whether the character code matches
 */
const unicodeLineEnding: CodeCheck = checker(/[\n\v\f\r\u0085\u2028\u2029]/)

export default unicodeLineEnding
