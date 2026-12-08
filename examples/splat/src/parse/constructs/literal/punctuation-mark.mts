/**
 * @file Constructs - punctuationMark
 * @module examples/splat/parse/constructs/literal/punctuationMark
 */

import factoryMarkers from '@flex-development/mark-factory-markers'
import { asciiPunctuation } from '@flex-development/mark-util-character'
import type {
  Construct,
  Effects,
  State,
  TokenizeContext
} from '@flex-development/mark/parse'
import { tt } from '@flex-development/splat/symbol'

/**
 * The punctuation mark construct.
 *
 * @see {@linkcode Construct}
 *
 * @const {Construct} punctuation
 */
const punctuationMark: Construct = { tokenize: tokenizePunctuationMark }

export default punctuationMark

/**
 * Tokenize a punctuation mark.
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
function tokenizePunctuationMark(
  this: TokenizeContext,
  effects: Effects,
  ok: State,
  nok: State
): State {
  return factoryMarkers(effects, ok, nok, {
    code: asciiPunctuation,
    type: tt.punctuationMark
  })
}
