/**
 * @file idStart
 * @module mark-util-character/lib/idStart
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import checker from './checker.mts'

/**
 * Check whether a character code can start an identifier.
 *
 * Matches `$`, `_`, and characters with the Unicode `ID_Start` property.
 *
 * @see {@linkcode CodeCheck}
 *
 * @this {void}
 *
 * @param {unknown} code
 *  The character code to check
 * @return {boolean}
 *  Whether the character code matches
 */
const idStart: CodeCheck = checker(/[$_\p{ID_Start}]/u)

export default idStart
