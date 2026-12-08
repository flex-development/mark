/**
 * @file Constructs - letter
 * @module examples/splat/parse/constructs/literal/letter
 */

import factoryMarkers from '@flex-development/mark-factory-markers'
import { asciiAlpha } from '@flex-development/mark-util-character'
import type {
  Construct,
  Effects,
  State,
  TokenizeContext
} from '@flex-development/mark/parse'
import { tt } from '@flex-development/splat/symbol'

/**
 * The letter construct.
 *
 * @see {@linkcode Construct}
 *
 * @const {Construct} letter
 */
const letter: Construct = { tokenize: tokenizeLetter }

export default letter

/**
 * Tokenize a letter.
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
function tokenizeLetter(
  this: TokenizeContext,
  effects: Effects,
  ok: State,
  nok: State
): State {
  return factoryMarkers(effects, ok, nok, { code: asciiAlpha, type: tt.letter })
}
