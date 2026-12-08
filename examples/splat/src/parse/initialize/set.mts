/**
 * @file Initialize - set
 * @module examples/splat/parse/initialize/set
 */

import { eos } from '@flex-development/mark-util-character'
import { splice } from '@flex-development/mark-util-chunked'
import { chars, ev } from '@flex-development/mark-util-symbol'
import type {
  Code,
  ContentType,
  Effects,
  Event,
  InitialConstruct,
  State,
  Token,
  TokenizeContext,
  TokenType
} from '@flex-development/mark/parse'
import { constants, tt } from '@flex-development/splat/symbol'
import { ok as assert } from 'devlop'
import postprocess from '../postprocess.mts'

/**
 * The initial bracket expression content construct.
 *
 * @see {@linkcode InitialConstruct}
 *
 * @const {InitialConstruct} set
 */
const set: InitialConstruct = {
  resolveAll: resolveAllSet,
  tokenize: tokenizeSet
}

export default set

/**
 * Resolve bracket expression content.
 *
 * Bracket expression content is transparent: it's parsed right now.\
 * This way, range expressions and their endpoints can be resolved.
 *
 * > 👉 **Note**: Only called if {@linkcode tokenizeSet} is successful at least
 * > once in the content.
 *
 * @this {void}
 *
 * @param {Event[]} events
 *  The current list of events
 * @param {TokenizeContext} context
 *  The tokenization context
 * @return {Event[]}
 *  The list of changed events
 */
function resolveAllSet(
  this: void,
  events: Event[],
  context: TokenizeContext
): Event[] {
  // always populated by `mark`.
  assert(context.parser.constructs.disable.null, 'expected `disable.null`')

  // resolve range expressions.
  if (!context.parser.constructs.disable.null.includes(tt.rangeExpression)) {
    postprocess(events) // postprocess events.

    /**
     * The list of token types that can be range expression points.
     *
     * @const {Set<TokenType>} rangePoints
     */
    const rangePoints: Set<TokenType> = new Set<TokenType>([
      tt.characterEscape,
      tt.controlCharacter,
      tt.data,
      tt.digit,
      tt.hexEscape,
      tt.letter,
      tt.lineEnding,
      tt.nulEscape,
      tt.punctuationMark,
      tt.unicodeEscape,
      tt.whitespace
    ])

    /**
     * The index of the current event.
     *
     * @var {number} index
     */
    let index: number = -1

    while (++index < events.length) {
      assert(events[index], 'expected events[index]')
      const [event, token, self] = events[index]!

      // entering a possible range expression separator.
      if (
        event === ev.enter &&
        token.type === tt.punctuationMark &&
        self.sliceSerialize(token) === chars.hyphenMinus
      ) {
        /**
         * The start index of the event after the `punctuationMark` event.
         *
         * @const {number} afterStart
         */
        const afterStart: number = index + 2

        /**
         * The end index of the event before the `punctuationMark` event.
         *
         * @const {number} previousEnd
         */
        const previousEnd: number = index - 1

        /**
         * The end index of the event after the `punctuationMark` event.
         *
         * @var {number} afterEnd
         */
        let afterEnd: number

        /**
         * The start index of the event before the `punctuationMark` event.
         *
         * @var {number} previousStart
         */
        let previousStart: number

        // preceded and succeeded by valid range points.
        if (
          events[previousEnd] &&
          events[afterStart] &&
          events[previousEnd][0] === ev.exit &&
          events[afterStart][0] === ev.enter &&
          events[previousEnd][2] === self &&
          events[afterStart][2] === self &&
          rangePoints.has(events[previousEnd][1].type) &&
          rangePoints.has(events[afterStart][1].type)
        ) {
          // get the end index of the after event.
          afterEnd = events.findIndex((event, i) => {
            return i > afterStart && event[1] === events[afterStart]![1]
          })

          // get the start index of the previous event.
          previousStart = events.findLastIndex((event, i) => {
            return i < previousEnd && event[1] === events[previousEnd]![1]
          })

          assert(events[afterEnd], 'expected `events[afterEnd]`')
          assert(events[previousStart], 'expected `events[previousStart]`')

          /**
           * The token representing the end point of the range expression.
           *
           * @const {Token} rangeEnd
           */
          const rangeEnd: Token = self.token(tt.rangeEnd, {
            start: events[afterStart][1].start,
            // eslint-disable-next-line sort-keys
            end: events[afterStart][1].end
          })

          /**
           * The token representing the start point of the range expression.
           *
           * @const {Token} rangeStart
           */
          const rangeStart: Token = self.token(tt.rangeStart, {
            start: events[previousEnd][1].start,
            // eslint-disable-next-line sort-keys
            end: events[previousEnd][1].end
          })

          /**
           * The token representing the range expression.
           *
           * @const {Token} rangeExpression
           */
          const rangeExpression: Token = self.token(tt.rangeExpression, {
            start: rangeStart.start, // eslint-disable-next-line sort-keys
            end: rangeEnd.end
          })

          /**
           * The events representing the resolved range expression.
           *
           * @const {Event[]} pack
           */
          const pack: Event[] = [
            [ev.enter, rangeExpression, self],
            [ev.enter, rangeStart, self],
            ...events.slice(previousStart, previousEnd + 1),
            [ev.exit, rangeStart, self],
            [ev.enter, rangeEnd, self],
            ...events.slice(afterStart, afterEnd + 1),
            [ev.exit, rangeEnd, self],
            [ev.exit, rangeExpression, self]
          ]

          // replace events with the `rangeExpression` event pack.
          splice(events, previousStart, (afterEnd - previousStart) + 1, pack)

          // continue resolving events after the range expression.
          index = previousStart + pack.length - 1
        }
      }
    }
  }

  return events
}

/**
 * Tokenize bracket expression content.
 *
 * @this {TokenizeContext}
 *
 * @param {Effects} effects
 *  The context object used to transition the state machine
 * @return {State}
 *  The initial state
 */
function tokenizeSet(this: TokenizeContext, effects: Effects): State {
  /**
   * The tokenization context.
   *
   * @const {TokenizeContext} self
   */
  const self: TokenizeContext = this

  /**
   * The current chunk token.
   *
   * @var {Token | undefined} chunk
   */
  let chunk: Token | undefined

  return check

  /**
   * Try constructs registered at the `set` content level.
   *
   * > 👉 **Note**: Constructs are checked before being attempted so chunks are
   * > not closed unless a construct can actually start at `code`.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function check(this: void, code: Code): State | undefined {
    return effects.check(
      self.parser.constructs.set,
      attempt, // enter new content.
      eos(code) ? eat : chunk ? swallow : eat // start or continue a chunk.
    )(code)
  }

  /**
   * Attempt to enter bracket expression content after confirming it can start.
   *
   * Open chunks are closed before new content is captured.
   *
   * Chunks with structured content (e.g. character classes, collating symbols)
   * between them are not linked together:
   *
   * ```txt
   * bracketExpression
   * └── chunkSet
   *     ├── chunkLiteral
   *     ├── characterClass
   *     └── chunkLiteral
   * ```
   *
   * > 👉 **Note**: Chunks are closed here instead of before calls to
   * > {@linkcode effects.check} in {@linkcode check} because checks revert
   * > tokenizer events, but they do not revert local variables captured by the
   * > state machine.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function attempt(this: void, code: Code): State | undefined {
    if (chunk) dump()
    return effects.attempt(self.parser.constructs.set, check)(code)
  }

  /**
   * Try starting a new literal chunk.
   *
   * At end of stream, the current chunk is closed before the end-of-content
   * token is emitted.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function eat(this: void, code: Code): State | undefined {
    if (eos(code)) {
      if (chunk) dump() // close the current chunk.

      // emit end of content.
      // this is the final event and token.
      effects.enter(tt.eoc)
      effects.consume(code)
      effects.exit(tt.eoc)
      return void code
    }

    /**
     * The content type of the new chunk.
     *
     * @const {ContentType} contentType
     */
    const contentType: ContentType = constants.contentTypeLiteral

    // start a new chunk.
    chunk = effects.enter(tt.chunkLiteral, { contentType })

    // consume the current code and recheck constructs.
    return swallow(code)
  }

  /**
   * Add `code` to the current chunk and recheck constructs.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function swallow(this: void, code: Code): State | undefined {
    assert(chunk, 'expected current chunk')
    assert(!eos(code), 'did not expect end of stream')
    return effects.consume(code), check
  }

  /**
   * Close the current chunk.
   *
   * @this {void}
   *
   * @return {undefined}
   */
  function dump(this: void): undefined {
    assert(chunk, 'expected current chunk')
    return chunk = void effects.exit(tt.chunkLiteral)
  }
}
