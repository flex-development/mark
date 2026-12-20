/**
 * @file isGrapheme
 * @module mark-util-character/lib/isGrapheme
 */

import type { Grapheme } from '@flex-development/mark/parse'
import isCodePoint from './is-code-point.mts'

/**
 * Check if `value` looks like a grapheme.
 *
 * > 👉 **Note**: Does **not** check if the grapheme is readonly,
 * > and only validates the representation of a grapheme, **not** whether the
 * > code points form a single grapheme cluster.
 *
 * @see {@linkcode Grapheme}
 *
 * @this {void}
 *
 * @param {unknown} value
 *  The thing to check
 * @return {value is Grapheme}
 *  Whether `value` is an array containing at least two (`2`) valid code points
 */
function isGrapheme(this: void, value: unknown): value is Grapheme {
  // cannot be a grapheme.
  if (!Array.isArray(value) || value.length < 2) return false

  // sparse arrays cannot be graphemes.
  for (const item of value) if (!isCodePoint(item)) return false

  // valid grapheme.
  return true
}

export default isGrapheme
