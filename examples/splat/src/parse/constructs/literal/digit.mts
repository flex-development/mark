/**
 * @file Constructs - digit
 * @module examples/splat/parse/constructs/literal/digit
 */

import factoryMarkers from '@flex-development/mark-factory-markers'
import { asciiDigit } from '@flex-development/mark-util-character'
import type {
  Construct,
  Effects,
  State,
  TokenizeContext
} from '@flex-development/mark/parse'
import { tt } from '@flex-development/splat/symbol'

/**
 * The digit construct.
 *
 * @see {@linkcode Construct}
 *
 * @const {Construct} digit
 */
const digit: Construct = { tokenize: tokenizeDigit }

export default digit

/**
 * Tokenize a digit.
 *
 * @this {TokenizeContext}
 *
 * @param {Effects} effects
 *  The context object used to transition the state machine
 * @param {State} ok
 *  The successful tokenization state
 * @param {State} nok
 *  The failed tokenization state
 * @return {State}
 *  The initial state
 */
function tokenizeDigit(
  this: TokenizeContext,
  effects: Effects,
  ok: State,
  nok: State
): State {
  return factoryMarkers(effects, ok, nok, { code: asciiDigit, type: tt.digit })
}
