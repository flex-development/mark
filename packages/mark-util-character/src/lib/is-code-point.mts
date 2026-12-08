/**
 * @file isCodePoint
 * @module mark-util-character/lib/isCodePoint
 */

import { codes } from '@flex-development/mark-util-symbol'
import type { CodePoint } from '@flex-development/mark/parse'
import eos from './eos.mts'
import isCode from './is-code.mts'

/**
 * Check if `value` is a valid code point.
 *
 * @see {@linkcode CodePoint}
 *
 * @this {void}
 *
 * @param {unknown} value
 *  The thing to check
 * @return {value is CodePoint}
 *  Whether `value` is a valid code point
 */
function isCodePoint(this: void, value: unknown): value is CodePoint {
  // not a valid code point.
  if (!isCode(value) || eos(value)) return false

  // valid code point is a number in the range `[codes.nul,codes.noncharacter]`.
  return value >= codes.nul && value <= codes.maxCodePoint
}

export default isCodePoint
