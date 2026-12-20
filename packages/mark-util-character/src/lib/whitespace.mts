/**
 * @file whitespace
 * @module mark-util-character/lib/whitespace
 */

import type { Whitespace } from '@flex-development/mark-util-character'
import { codes } from '@flex-development/mark-util-symbol'
import space from './space.mts'

/**
 * Check if `code` is whitespace.
 *
 * Matches {@linkcode space}, horizontal tabs (raw and normalized), vertical
 * tabs, form feeds, and no-break spaces.
 *
 * @see {@linkcode Whitespace}
 *
 * @this {void}
 *
 * @param {unknown} code
 *  The character code to check
 * @return {code is Whitespace}
 *  Whether `code` is a whitespace code
 */
function whitespace(this: void, code: unknown): code is Whitespace {
  switch (code) {
    case codes.horizontalTab:
    case codes.ht:
    case codes.vt:
    case codes.ff:
    case codes.nbsp:
      return true
    default:
      return space(code)
  }
}

export default whitespace
