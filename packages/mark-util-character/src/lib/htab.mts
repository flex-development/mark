/**
 * @file htab
 * @module mark-util-character/lib/htab
 */

import type { HorizontalTab } from '@flex-development/mark-util-character'
import { codes } from '@flex-development/mark-util-symbol'

/**
 * Check if `code` is a horizontal tab.
 *
 * @this {void}
 *
 * @param {unknown} code
 *  The character code to check
 * @return {code is HorizontalTab}
 *  Whether `code` is a horizontal tab code
 */
function htab(this: void, code: unknown): code is HorizontalTab {
  return code === codes.horizontalTab || code === codes.ht
}

export default htab
