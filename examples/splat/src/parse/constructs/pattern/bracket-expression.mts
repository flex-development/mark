/**
 * @file Constructs - bracketExpression
 * @module examples/splat/parse/pattern/constructs/bracketExpression
 */

import { eol, eos } from '@flex-development/mark-util-character'
import { codes } from '@flex-development/mark-util-symbol'
import type {
  Code,
  Effects,
  NamedConstruct,
  PartialConstruct,
  Place,
  State,
  Token,
  TokenizeContext
} from '@flex-development/mark/parse'
import { constants, tt } from '@flex-development/splat/symbol'
import { ok as assert } from 'devlop'
import bracketNegation from '../set/bracket-negation.mts'

/**
 * The bracket expression construct.
 *
 * Bracket expressions match any one of the enclosed characters.
 *
 * Two characters separated by a hyphen (`-`) denotes a *range expression*;
 * any character that falls between those two characters, inclusive, using the
 * current locale’s collating sequence and character set, matches.
 *
 * If the first character following the opener (`[`) is a caret (`^`) or an
 * exclamation point (`!`), then any character not within the range matches.
 *
 * To match a hyphen (`-`), include it as the first or last character in the
 * set. To match a closing bracket (`]`), include it as the first character in
 * the set.
 *
 * @see {@linkcode NamedConstruct}
 *
 * @const {NamedConstruct} bracketExpression
 */
const bracketExpression: NamedConstruct = {
  name: tt.bracketExpression,
  tokenize: tokenizeBracketExpression
}

export default bracketExpression

/**
 * The bracket expression content construct.
 *
 * @internal
 *
 * @const {PartialConstruct} bracketExpressionContent
 */
const bracketExpressionContent: PartialConstruct = {
  partial: true,
  tokenize: tokenizeBracketExpressionContent
}

/**
 * Tokenize a bracket expression.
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
function tokenizeBracketExpression(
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

  /**
   * The number of consecutive backslashes immediately preceding
   * the current code.
   *
   * An odd-length run escapes a closing marker.\
   * The count is reset when a non-backslash character code is seen.
   *
   * @var {number} backslashes
   */
  let backslashes: number = 0

  /**
   * Whether a bracket negation marker is waiting to be consumed.
   *
   * @var {boolean | undefined} pendingNegation
   */
  let pendingNegation: boolean | undefined

  /**
   * The previous chunk token.
   *
   * @var {Token | undefined} previous
   */
  let previous: Token | undefined

  /**
   * Whether a value has been seen inside the bracket expression.
   *
   * This prevents:
   *
   * ```markdown
   * > | []
   * > | [^]
   * ```
   *
   * from being treated as valid expressions, while allowing:
   *
   * ```markdown
   * > | []]
   * > | [^]]
   * ```
   *
   * where `]` is the first literal value.
   *
   * @var {boolean} valueSeen
   */
  let valueSeen: boolean = false

  return bracketExpression

  /**
   * At the beginning of a bracket expression.
   *
   * @example
   *  ```markdown
   *  > | [abc]
   *      ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | [^xyz]
   *      ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/**index.[cm]ts
   *                  ^
   *  ```
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function bracketExpression(this: void, code: Code): State | undefined {
    assert(
      code === codes.leftSquareBracket,
      'expected `codes.leftSquareBracket`'
    )

    // consume the opening marker.
    effects.enter(tt.bracketExpression)
    effects.consume(code)

    // check for a negation marker.
    // if successful, update the pending negation state and start a new chunk.
    // start a new chunk immediately otherwise.
    return effects.check(bracketNegation, atNegation, startChunk)
  }

  /**
   * At a negation marker.
   *
   * @example
   *  ```markdown
   *  > | [^]
   *       ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | [^abc]
   *       ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | [!xyz]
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
  function atNegation(this: void, code: Code): State | undefined {
    pendingNegation = true
    return startChunk(code)
  }

  /**
   * Start a new bracket expression content chunk.
   *
   * @example
   *  ```markdown
   *  > | [^xyz]
   *       ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/*.[cm]ts
   *             ^
   *  ```
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function startChunk(this: void, code: Code): State | undefined {
    // prevent an empty chunk from forming.
    if (code === codes.rightSquareBracket && self.eol(self.previous)) {
      effects.consume(code) // consume the closing marker.
      return finishBracketExpression // finish the bracket expression.
    }

    /**
     * The new chunk token.
     *
     * @const {Token} token
     */
    const token: Token = effects.enter(tt.chunkSet, {
      contentType: constants.contentTypeSet,
      previous
    })

    // link tokens.
    token.previous = previous
    if (previous) previous.next = token
    previous = token // the new chunk `token` is now the `previous` chunk token.

    // capture the negation marker without marking a value as seen.
    if (pendingNegation) {
      pendingNegation = false
      return effects.consume(code), insideChunk
    }

    // start adding to the chunk.
    return insideChunk(code)
  }

  /**
   * Inside a bracket expression content chunk.
   *
   * @example
   *  ```markdown
   *  > | [^xyz]
   *       ^^^^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/*.[cm]ts
   *             ^^
   *  ```
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function insideChunk(this: void, code: Code): State | undefined {
    assert(self.containerState, 'expected `containerState` inside expression')

    // at end of stream.
    if (eos(code)) return nok(code)

    /**
     * Whether {@linkcode code} is escaped by an odd-length run of immediately
     * preceding backslashes.
     *
     * @const {boolean} escaped
     */
    const escaped: boolean = backslashes % 2 === 1

    // extend the current run of consecutive backslashes.
    if (code === codes.backslash) return ++backslashes, addToChunk(code)

    // reset the consecutive backslash count.
    backslashes = 0

    // inside structured content.
    if (self.containerState.setEnd) {
      /**
       * The current place in the content.
       *
       * @const {Place} now
       */
      const now: Place = self.now()

      // still inside structured bracket expression content.
      if (now.offset < self.containerState.setEnd.offset) {
        return addToChunk(code)
      }

      // outside of structured bracket expression content.
      delete self.containerState.setEnd
    }

    // an unescaped left square bracket may open structured content.
    // the `bracketExpressionContent` will check for such content.
    // the place that content ends is `self.containerState.setEnd`.
    if (!escaped && code === codes.leftSquareBracket) {
      return effects.check(
        bracketExpressionContent,
        addToChunk,
        addToChunk
      )(code)
    }

    // an unescaped right square bracket can end the bracket expression.
    if (!escaped && code === codes.rightSquareBracket) {
      // a value has not been seen yet.
      // add the unescaped right square bracket to the chunk.
      if (!valueSeen) return addToChunk(code)

      // the unescaped right square bracket ends the bracket expression.
      // a value has been seen and traversal is outside of structured content.
      effects.exit(tt.chunkSet) // finish the chunk.
      effects.consume(code) // consume the closing marker.
      return finishBracketExpression // finish the bracket expression.
    }

    // at the end of a line.
    // capture the line ending, then start a new content chunk.
    // the line ending is captured here so escaped line endings are respected.
    if (eol(code)) {
      effects.consume(code)
      effects.exit(tt.chunkSet)
      return valueSeen = true, startChunk
    }

    // add to the current chunk.
    return addToChunk(code)
  }

  /**
   * Add `code` to the current chunk.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function addToChunk(this: void, code: Code): State | undefined {
    assert(!eos(code), 'did not expect end of stream')
    return valueSeen = true, effects.consume(code), insideChunk
  }

  /**
   * Finish the bracket expression.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function finishBracketExpression(this: void, code: Code): State | undefined {
    effects.exit(tt.bracketExpression)
    return ok(code)
  }
}

/**
 * Tokenize bracket expression content.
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
function tokenizeBracketExpressionContent(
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

  return effects.attempt(self.parser.constructs.set, afterSet, nok)

  /**
   * Capture the place where bracket expression content ends.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function afterSet(this: void, code: Code): State | undefined {
    assert(self.containerState, 'expected `containerState` inside expression')
    self.containerState.setEnd = self.now()
    return ok(code)
  }
}
