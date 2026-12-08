/**
 * @file asciiLowerAlpha
 * @module mark-util-character/lib/asciiLowerAlpha
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import checker from './checker.mts'

/**
 * Check whether a character code represents an ASCII lower alpha.
 *
 * An ***ASCII lower alpha*** is a character
 * in the inclusive range `U+0061` (`a`) to `U+007A` (`z`).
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
const asciiLowerAlpha: CodeCheck = checker(/[a-z]/)

export default asciiLowerAlpha
