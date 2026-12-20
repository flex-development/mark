/**
 * @file isCodePoint
 * @module mark-util-character/lib/isCodePoint
 */

import { codes } from '@flex-development/mark-util-symbol'
import type { CodePoint } from '@flex-development/mark/parse'

/**
 * Check if `value` is a valid Unicode code point.
 *
 * Code points are integers in the inclusive range `U+0000` to `U+10FFFF`.
 *
 * > 👉 **Note**: Includes surrogate code points and excludes special stream
 * > codes.\
 * > It does not check whether a Unicode character is assigned.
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
  return (
    Number.isInteger(value) &&
    value >= codes.nul &&
    value <= codes.maxCodePoint
  )
}

export default isCodePoint
