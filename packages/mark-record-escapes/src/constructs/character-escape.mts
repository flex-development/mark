/**
 * @file Constructs - characterEscape
 * @module mark-record-escapes/constructs/characterEscape
 */

import factoryMarkers from '@flex-development/mark-factory-markers'
import { codes, tt } from '@flex-development/mark-util-symbol'
import type {
  Code,
  Effects,
  NamedConstruct,
  State,
  TokenizeContext
} from '@flex-development/mark/parse'

/**
 * The character escape sequence construct.
 *
 * Matches a backslash followed by any character code other than end of stream.\
 * The construct does not restrict which other character codes may be escaped.
 *
 * Emits a `characterEscape` token containing:
 *
 * - `escapeMarker`: the backslash
 * - `characterEscapeValue`: the escaped character
 *
 * @see {@linkcode NamedConstruct}
 *
 * @const {NamedConstruct} characterEscape
 */
const characterEscape: NamedConstruct = {
  name: tt.characterEscape,
  tokenize: tokenizeCharacterEscape
}

export default characterEscape

/**
 * Tokenize a character escape sequence.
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
function tokenizeCharacterEscape(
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

    // enter the character escape.
    effects.enter(tt.characterEscape)

    // try capturing the escape marker and value.
    return factoryMarkers(effects, afterEscapeValue, nok, [
      { code, type: tt.escapeMarker },
      { code: true, type: tt.characterEscapeValue }
    ])(code)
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
  function afterEscapeValue(this: void, code: Code): State | undefined {
    effects.exit(tt.characterEscape) // finish the character escape.
    return ok(code)
  }
}
