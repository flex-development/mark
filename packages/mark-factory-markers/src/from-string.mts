/**
 * @file fromString
 * @module mark-factory-markers/fromString
 */

import type { MarkerSequence } from '@flex-development/mark/parse'
import { ok as assert } from 'devlop'

/**
 * Create a marker sequence from a non-empty string.
 *
 * Each Unicode code point in the string is represented by a marker info object
 * containing its corresponding character code.
 *
 * The string is not preprocessed.
 *
 * @see {@linkcode MarkerSequence}
 *
 * @this {void}
 *
 * @param {string} string
 *  The marker string
 * @return {MarkerSequence}
 *  The marker sequence
 */
function fromString(this: void, string: string): MarkerSequence {
  assert(string.length, 'expected non-empty marker string')
  return [...string].map(ch => ({ code: ch.codePointAt(0)! })) as MarkerSequence
}

export default fromString
