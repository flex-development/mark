/**
 * @file Constructs - nulEscape
 * @module mark-record-escapes/constructs/nulEscape
 */

import { asciiDigit } from '@flex-development/mark-util-character'
import { codes, tt } from '@flex-development/mark-util-symbol'
import type {
  Code,
  Effects,
  NamedConstruct,
  State,
  TokenizeContext
} from '@flex-development/mark/parse'

/**
 * The `nul` escape sequence construct.
 *
 * Matches `\0` when it is not immediately followed by an ASCII digit.
 *
 * When using the default escape sequence construct record,
 * a sequence such as `\01` falls back to the general character escape sequence
 * construct, which captures `\0` and leaves `1` unconsumed.
 *
 * Emits a `nulEscape` token containing:
 *
 * - `escapeMarker`: the backslash
 * - `nulEscapeValue`: the zero
 *
 * @see {@linkcode NamedConstruct}
 *
 * @const {NamedConstruct} nulEscape
 */
const nulEscape: NamedConstruct = {
  name: tt.nulEscape,
  tokenize: tokenizeNulEscape
}

export default nulEscape

/**
 * Tokenize a `nul` escape sequence.
 *
 * @internal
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
function tokenizeNulEscape(
  this: TokenizeContext,
  effects: Effects,
  ok: State,
  nok: State
): State {
  return startEscape

  /**
   * Start the escape sequence.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function startEscape(this: void, code: Code): State | undefined {
    // cannot start escape sequence.
    if (code !== codes.backslash) return nok(code)

    // start the nul escape.
    effects.enter(tt.nulEscape)

    // capture the escape marker.
    effects.enter(tt.escapeMarker)
    effects.consume(code)
    effects.exit(tt.escapeMarker)

    return zero
  }

  /**
   * After the escape marker.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function zero(this: void, code: Code): State | undefined {
    // the escape sequence value of a nul escape must be `0`.
    if (code !== codes.digit0) return nok(code)

    // capture the nul escape sequence value.
    effects.enter(tt.nulEscapeValue)
    effects.consume(code)
    effects.exit(tt.nulEscapeValue)

    // ensure a digit does not follow the escape sequence value.
    return afterZero
  }

  /**
   * After the escape sequence value.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function afterZero(this: void, code: Code): State | undefined {
    if (asciiDigit(code)) return nok(code) // digit not allowed here.
    effects.exit(tt.nulEscape) // finish the escape sequence.
    return ok(code)
  }
}
