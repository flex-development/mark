/**
 * @file checker
 * @module mark-util-character/lib/checker
 */

import type { Serialize } from '@flex-development/mark-util-character'
import type { CodeCheck } from '@flex-development/mark/parse'
import isCodePoint from './is-code-point.mts'
import isCode from './is-code.mts'

export default checker

/**
 * Create a code check, i.e. guard, from a regular expression.
 *
 * After serializing a character code, the guard will check if the character
 * matches the bound regex.
 *
 * @see {@linkcode CodeCheck}
 *
 * @this {void}
 *
 * @param {RegExp | string} test
 *  The regular expression or regular expression pattern
 * @param {Serialize | null | undefined} [serialize]
 *  Serialize a character code
 * @return {CodeCheck}
 *  The code check
 */
function checker(
  this: void,
  test: RegExp | string,
  serialize?: Serialize | null | undefined
): CodeCheck {
  return check.bind(typeof test === 'string' ? new RegExp(test) : test)

  /**
   * Check whether `codes` matches the bound regex.
   *
   * @this {RegExp}
   *  The regular expression to match against
   *
   * @param {unknown} code
   *  The character code to check
   * @return {boolean}
   *  Whether the character code matches the bound regex
   */
  function check(this: RegExp, code: unknown): boolean {
    if (!isCode(code)) return false // cannot match.

    // reset the last match index.
    this.lastIndex = 0

    // check custom serialized code point.
    if (serialize) return this.test(serialize(code))

    // check valid code point.
    if (isCodePoint(code)) return this.test(String.fromCodePoint(code))

    // invalid code point.
    return false
  }
}
