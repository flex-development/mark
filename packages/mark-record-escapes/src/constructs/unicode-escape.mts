/**
 * @file Constructs - unicodeEscape
 * @module mark-record-escapes/constructs/unicodeEscape
 */

import factoryMarkers from '@flex-development/mark-factory-markers'
import { asciiHexDigit } from '@flex-development/mark-util-character'
import { codes, tt } from '@flex-development/mark-util-symbol'
import type {
  Code,
  Effects,
  MarkerSequence,
  NamedConstruct,
  PartialConstruct,
  State,
  TokenizeContext
} from '@flex-development/mark/parse'

/**
 * The Unicode escape sequence construct.
 *
 * Matches `\u` followed by exactly four (`4`) ASCII hexadecimal digits.
 *
 * If fewer than four hexadecimal digits follow the prefix, only the available
 * digits are captured.\
 * The escape token, and value token if present, are marked as `malformed`.\
 * The first nonmatching code is not consumed.
 *
 * Emits a `unicodeEscape` token containing:
 *
 * - `characterEscape`: the `\u` prefix,
 * containing the `escapeMarker` and `characterEscapeValue` tokens
 * - `unicodeEscapeValue`: the hexadecimal digits, when present
 *
 * > 👉 **Note**: Braced escapes (e.g. `\u{1F680}`) are not supported.\
 * > This construct captures the `\u` prefix as a malformed escape in that case.
 *
 * @see {@linkcode NamedConstruct}
 *
 * @const {NamedConstruct} unicodeEscape
 */
const unicodeEscape: NamedConstruct = {
  name: tt.unicodeEscape,
  tokenize: tokenizeUnicodeEscape
}

export default unicodeEscape

/**
 * The wellformed Unicode escape sequence value construct.
 *
 * Matches exactly four ASCII hexadecimal digits.
 *
 * @internal
 *
 * @const {PartialConstruct} unicodeEscapeValue
 */
const unicodeEscapeValue: PartialConstruct = {
  partial: true,
  tokenize: tokenizeUnicodeEscapeValue
}

/**
 * The malformed Unicode escape sequence value construct.
 *
 * Captures the available hexadecimal digits when a wellformed escape sequence
 * value cannot be captured.
 *
 * If no hexadecimal digits are encountered, tokenization succeeds without
 * emitting a value token.
 *
 * @internal
 *
 * @const {PartialConstruct} malformedUnicodeEscapeValue
 */
const malformedUnicodeEscapeValue: PartialConstruct = {
  partial: true,
  tokenize: tokenizeMalformedUnicodeEscapeValue
}

/**
 * Tokenize a Unicode escape sequence.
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
function tokenizeUnicodeEscape(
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

    // start the unicode escape and the inner character escape.
    effects.enter(tt.unicodeEscape)
    effects.enter(tt.characterEscape)

    // capture the escape marker.
    effects.enter(tt.escapeMarker)
    effects.consume(code)
    effects.exit(tt.escapeMarker)

    return u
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
  function u(this: void, code: Code): State | undefined {
    // the character escape sequence value of a unicode escape must be 'u'.
    if (code !== codes.lowercaseU) return nok(code)

    // capture the character escape sequence value.
    effects.enter(tt.characterEscapeValue)
    effects.consume(code)
    effects.exit(tt.characterEscapeValue)

    // finish the inner character escape.
    effects.exit(tt.characterEscape)

    // try capturing a wellformed escape sequence value.
    // if the attempt fails, try capturing a malformed escape sequence value.
    return effects.attempt(
      unicodeEscapeValue,
      endEscape,
      effects.attempt(malformedUnicodeEscapeValue, endMalformedEscape)
    )
  }

  /**
   * After a wellformed escape sequence value.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function endEscape(this: void, code: Code): State | undefined {
    effects.exit(tt.unicodeEscape)
    return ok(code)
  }

  /**
   * After a malformed escape sequence value.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function endMalformedEscape(this: void, code: Code): State | undefined {
    effects.exit(tt.unicodeEscape).malformed = true
    return ok(code)
  }
}

/**
 * Tokenize a wellformed Unicode escape sequence value.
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
function tokenizeUnicodeEscapeValue(
  this: TokenizeContext,
  effects: Effects,
  ok: State,
  nok: State
): State {
  /**
   * The expected marker sequence.
   *
   * @const {MarkerSequence} markers
   */
  const markers: MarkerSequence = [
    asciiHexDigit,
    asciiHexDigit,
    asciiHexDigit,
    asciiHexDigit
  ]

  return startEscapeValue

  /**
   * Start the escape sequence value.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function startEscapeValue(this: void, code: Code): State | undefined {
    effects.enter(tt.unicodeEscapeValue)
    return factoryMarkers(effects, endEscapeValue, nok, markers)(code)
  }

  /**
   * Finish the escape sequence value.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function endEscapeValue(this: void, code: Code): State | undefined {
    effects.exit(tt.unicodeEscapeValue)
    return ok(code)
  }
}

/**
 * Tokenize a malformed Unicode escape sequence value.
 *
 * @internal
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
function tokenizeMalformedUnicodeEscapeValue(
  this: TokenizeContext,
  effects: Effects,
  ok: State
): State {
  /**
   * The expected marker sequence.
   *
   * @const {MarkerSequence} markers
   */
  const markers: MarkerSequence = [
    asciiHexDigit,
    { code: asciiHexDigit, optional: true },
    { code: asciiHexDigit, optional: true },
    { code: asciiHexDigit, optional: true }
  ]

  return startEscapeValue

  /**
   * Start the escape sequence value.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function startEscapeValue(this: void, code: Code): State | undefined {
    if (!asciiHexDigit(code)) return ok(code)

    // start the escape sequence value.
    effects.enter(tt.unicodeEscapeValue)

    // try capturing no more than 4 hex digits.
    return factoryMarkers(
      effects,
      endEscapeValue,
      endEscapeValue,
      markers
    )(code)
  }

  /**
   * Finish the escape sequence value.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function endEscapeValue(this: void, code: Code): State | undefined {
    effects.exit(tt.unicodeEscapeValue).malformed = true
    return ok(code)
  }
}
