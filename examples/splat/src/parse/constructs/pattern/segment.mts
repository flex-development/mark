/**
 * @file Constructs - segment
 * @module examples/splat/parse/pattern/constructs/segment
 */

import { eol, eos } from '@flex-development/mark-util-character'
import { codes } from '@flex-development/mark-util-symbol'
import type {
  Code,
  Construct,
  Effects,
  State,
  Token,
  TokenizeContext
} from '@flex-development/mark/parse'
import { constants, tt } from '@flex-development/splat/symbol'
import { ok as assert } from 'devlop'

/**
 * The segment construct.
 *
 * A segment begins with a forward slash (`/`).
 * It ends when an unescaped forward slash is seen, or end of stream is reached.
 *
 * > 👉 **Note**: Like `micromatch`, `splat` only considers forward slashes
 * > (`/`) to be separators, even on windows, which is consistent with bash
 * > behavior.
 *
 * @see {@linkcode Construct}
 *
 * @const {Construct} segment
 */
const segment: Construct = { tokenize: tokenizeSegment }

export default segment

/**
 * Tokenize a pattern segment.
 *
 * @this {TokenizeContext}
 *
 * @param {Effects} effects
 *  The context object used to transition the state machine
 * @param {State} ok
 *  The successful tokenization state
 * @return {State}
 *  The initial state
 */
function tokenizeSegment(
  this: TokenizeContext,
  effects: Effects,
  ok: State
): State {
  /**
   * The number of consecutive backslashes immediately preceding
   * the current code.
   *
   * An odd-length run escapes a separator.\
   * The count is reset when a non-backslash character code is seen.
   *
   * @var {number} backslashes
   */
  let backslashes: number = 0

  /**
   * The previous pattern content chunk.
   *
   * @var {Token | undefined} previous
   */
  let previous: Token | undefined

  return startSegment

  /**
   * At the beginning of a segment.
   *
   * @example
   *  ```markdown
   *  > | src/
   *         ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src//
   *         ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/\/
   *         ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/*.[cm]ts
   *         ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/index.[cm]ts
   *         ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/__tests__/*.spec.mts
   *         ^
   *  ```
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function startSegment(this: void, code: Code): State | undefined {
    assert(code === codes.slash, 'expected `codes.slash`')

    // start the segment.
    effects.enter(tt.segment)

    // consume the opening marker.
    effects.enter(tt.separator)
    effects.consume(code)
    effects.exit(tt.separator)

    // try starting a new pattern content chunk.
    return beforeChunk
  }

  /**
   * Before starting a new chunk.
   *
   * @example
   *  ```markdown
   *  > | src/
   *          ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src//
   *          ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/\/
   *          ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/*.[cm]ts
   *          ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/index.[cm]ts
   *          ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/__tests__/*.spec.mts
   *          ^
   *  ```
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function beforeChunk(this: void, code: Code): State | undefined {
    // unescaped separator or at end of stream.
    // finish the current segment without starting a new pattern content chunk.
    if (code === codes.slash || eos(code)) return endSegment(code)

    // start a new pattern content chunk.
    return startChunk(code)
  }

  /**
   * Start a new pattern content chunk.
   *
   * @example
   *  ```markdown
   *  > | src/\/
   *          ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/*.[cm]ts
   *          ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/index.[cm]ts
   *          ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/__tests__/*.spec.mts
   *          ^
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
    /**
     * The new chunk token.
     *
     * @const {Token} token
     */
    const token: Token = effects.enter(tt.chunkPattern, {
      contentType: constants.contentTypePattern,
      previous
    })

    // link tokens.
    token.previous = previous
    if (previous) previous.next = token
    previous = token // the new chunk `token` is now the `previous` chunk token.

    // start adding to the chunk.
    return insideChunk(code)
  }

  /**
   * Inside a pattern content chunk.
   *
   * @example
   *  ```markdown
   *  > | src/\/
   *          ^^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/*.[cm]ts
   *          ^^^^^^^^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/index.[cm]ts
   *          ^^^^^^^^^^^^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/__tests__/*.spec.mts
   *          ^^^^^^^^^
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
    // at end of stream.
    if (eos(code)) return endChunkAndSegment(code)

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

    // an unescaped slash ends the segment.
    if (!escaped && code === codes.slash) return endChunkAndSegment(code)

    // at the end of a line.
    // capture the line ending, then start a new pattern content chunk.
    // the line ending is captured here so escaped line endings are respected.
    if (eol(code)) {
      effects.consume(code)
      effects.exit(tt.chunkPattern)
      return beforeChunk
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
    return effects.consume(code), insideChunk
  }

  /**
   * At the end of a chunk and segment.
   *
   * @example
   *  ```markdown
   *  > | src//
   *          ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/**
   *            ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/*.[cm]ts
   *                  ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/index.[cm]ts
   *                      ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/__tests__/*.spec.mts
   *                   ^
   *  ```
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function endChunkAndSegment(this: void, code: Code): State | undefined {
    effects.exit(tt.chunkPattern)
    return endSegment(code)
  }

  /**
   * At the end of a segment.
   *
   * @example
   *  ```markdown
   *  > | src//
   *          ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/**
   *            ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/*.[cm]ts
   *                  ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/index.[cm]ts
   *                      ^
   *  ```
   *
   * @example
   *  ```markdown
   *  > | src/__tests__/*.spec.mts
   *                   ^
   *  ```
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function endSegment(this: void, code: Code): State | undefined {
    effects.exit(tt.segment)
    return ok(code)
  }
}
