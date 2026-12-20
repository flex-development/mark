/**
 * @file isCode
 * @module mark-util-character/lib/isCode
 */

import type { Code } from '@flex-development/mark/parse'
import eos from './eos.mts'
import type isCodePoint from './is-code-point.mts'

/**
 * Check if `value` looks like a character code.
 *
 * > 👉 **Note**: Does **not** check the validity of code points.\
 * > To check for valid code points, use {@linkcode isCodePoint}.
 *
 * @see {@linkcode Code}
 *
 * @this {void}
 *
 * @param {unknown} value
 *  The thing to check
 * @return {value is Code}
 *  Whether `value` is a number or `null`
 */
function isCode(this: void, value: unknown): value is Code {
  return typeof value === 'number' || eos(value)
}

export default isCode
