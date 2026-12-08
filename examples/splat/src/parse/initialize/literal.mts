/**
 * @file Initialize - literal
 * @module examples/splat/parse/initialize/literal
 */

import { eos } from '@flex-development/mark-util-character'
import type {
  Code,
  Effects,
  InitialConstruct,
  Place,
  State,
  Token,
  TokenizeContext
} from '@flex-development/mark/parse'
import { tt } from '@flex-development/splat/symbol'

/**
 * The initial literal content construct.
 *
 * @see {@linkcode InitialConstruct}
 *
 * @const {InitialConstruct} literal
 */
const literal: InitialConstruct = { tokenize: tokenizeLiteral }

export default literal

/**
 * Tokenize literal content.
 *
 * @this {TokenizeContext}
 *
 * @param {Effects} effects
 *  The context object used to transition the state machine
 * @return {State}
 *  The initial state
 */
function tokenizeLiteral(this: TokenizeContext, effects: Effects): State {
  /**
   * The tokenization context.
   *
   * @const {TokenizeContext} self
   */
  const self: TokenizeContext = this

  /**
   * The token spanning the current grapheme.
   *
   * @var {Token | undefined} grapheme
   */
  let grapheme: Token | undefined

  return attempt

  /**
   * Try constructs registered at the `literal` content level.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function attempt(this: void, code: Code): State | undefined {
    return effects.attempt(self.parser.constructs.literal, attempt, data)(code)
  }

  /**
   * Capture the current `code` as `data`.
   *
   * At end of stream, an `eoc` token is emitted instead.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function data(this: void, code: Code): State | undefined {
    // emit end of content.
    // this is the final event and token.
    if (eos(code)) {
      if (grapheme) {
        grapheme = undefined
        effects.exit(tt.data)
      }

      effects.enter(tt.eoc)
      effects.consume(code)
      effects.exit(tt.eoc)
      return void code
    }

    /**
     * The current place in the content.
     *
     * @const {Place} now
     */
    const now: Place = self.now()

    // keep code points in graphemes together.
    if (grapheme) {
      // more code points to consume.
      if (now._graphIndex > 0) return effects.consume(code), data

      // grapheme done.
      effects.exit(tt.data)
      grapheme = undefined

      // new adjacent graphmeme.
      if (!now._graphIndex) return data(code)
      return attempt(code)
    }

    // new grapheme.
    if (!now._graphIndex) {
      grapheme = effects.enter(tt.data)
      return effects.consume(code), data
    }

    // capture the current code.
    effects.enter(tt.data)
    effects.consume(code)
    effects.exit(tt.data)

    // try capturing new literal content.
    return attempt
  }
}
