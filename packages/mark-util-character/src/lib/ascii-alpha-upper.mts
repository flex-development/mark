/**
 * @file asciiUpperAlpha
 * @module mark-util-character/lib/asciiUpperAlpha
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import checker from './checker.mts'

/**
 * Check whether a character code represents an ASCII upper alpha.
 *
 * An ***ASCII upper alpha*** is a character
 * in the inclusive range `U+0041` (`A`) to `U+005A` (`Z`).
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
const asciiUpperAlpha: CodeCheck = checker(/[A-Z]/)

export default asciiUpperAlpha
