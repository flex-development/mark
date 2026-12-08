/**
 * @file Constructs - bracketNegation
 * @module splat/parse/constructs/set/bracketNegation
 */

import { bos } from '@flex-development/mark-util-character'
import { codes } from '@flex-development/mark-util-symbol'
import type {
  Code,
  Effects,
  NamedConstruct,
  State,
  TokenizeContext
} from '@flex-development/mark/parse'
import { constants, tt } from '@flex-development/splat/symbol'

/**
 * The bracket negation construct.
 *
 * @see {@linkcode NamedConstruct}
 *
 * @const {NamedConstruct} bracketNegation
 */
const bracketNegation: NamedConstruct = {
  name: tt.bracketNegation,
  previous: previousBracketNegation,
  tokenize: tokenizeBracketNegation
}

export default bracketNegation

/**
 * Check if the previous character `code` can precede a bracket negation.
 *
 * @this {TokenizeContext}
 *
 * @param {Code} code
 *  The previous character code
 * @return {boolean}
 *  Whether `code` can precede a bracket negation
 */
function previousBracketNegation(this: TokenizeContext, code: Code): boolean {
  if (this.contentType === constants.contentTypeSet) return bos(code)
  return true
}
/**
 * Tokenize a bracket negation.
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
function tokenizeBracketNegation(
  this: TokenizeContext,
  effects: Effects,
  ok: State,
  nok: State
): State {
  /**
   * The tokenization context.
   *
   * @const {TokenizeContext} self
   */
  const self: TokenizeContext = this

  return maybeNegationMarker

  /**
   * At a possible negation marker.
   *
   * @example
   *  ```markdown
   *  > | [^xyz]
   *       ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | [!abc]
   *       ^
   *  ```
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function maybeNegationMarker(this: void, code: Code): State | undefined {
    if (
      code === codes.caret ||
      code === codes.exclamationMark && self.posix !== false
    ) {
      effects.enter(tt.bracketNegation)
      effects.consume(code)
      effects.exit(tt.bracketNegation)
      return ok
    }

    // not a negation marker.
    return nok(code)
  }
}
