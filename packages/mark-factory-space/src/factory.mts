/**
 * @file factorySpace
 * @module mark-factory-space/factory
 */

import type { Options } from '@flex-development/mark-factory-space'
import { eos, whitespace } from '@flex-development/mark-util-character'
import type {
  Code,
  CodeCheck,
  Effectors,
  Effects,
  State,
  TokenFields,
  TokenType
} from '@flex-development/mark/parse'
import { ok as assert } from 'devlop'

export default factorySpace

/**
 * Tokenize whitespace.
 *
 * By default, the factory consumes character codes matched
 * by the {@linkcode whitespace} predicate.\
 * A custom matcher can be supplied through `options.test`.\
 * The {@linkcode eos} code cannot be matched.
 *
 * If no matching codes can be consumed, the factory switches to `options.nok`
 * when provided, or to `ok` otherwise, without emitting a token or consuming
 * any character codes.
 *
 * The limit, `options.max`, counts matching character codes, not source offsets
 * or columns.\
 * Normalized horizontal tabs and their virtual spaces each count as one code.\
 * For example, a limit of `3` permits at most two (`2`) codes to be consumed;
 * a limit of `1` permits none.\
 * A limit of `0`, `null`, or `undefined` imposes no bound.
 *
 * @see {@linkcode Effectors}
 * @see {@linkcode Options}
 * @see {@linkcode State}
 *
 * @this {void}
 *
 * @param {Effectors} effects
 *  The context object used to transition the state machine
 * @param {State} ok
 *  The successful tokenization state
 * @param {Options | null | undefined} [options]
 *  The tokenization options
 * @return {State}
 *  The initial state
 */
function factorySpace(
  this: void,
  effects: Effectors,
  ok: State,
  options?: Options | null | undefined
): State

/**
 * Tokenize whitespace.
 *
 * The factory consumes character codes matched by the {@linkcode whitespace}
 * predicate.\
 * If no matching codes can be consumed, the factory switches to `ok` without
 * emitting a token or consuming any character codes.
 *
 * The `max` counts matching character codes, not source offsets or columns.\
 * Normalized horizontal tabs and their virtual spaces each count as one code.\
 * For example, a limit of `3` permits at most two (`2`) codes to be consumed;
 * a limit of `1` permits none.\
 * A limit of `0`, `null`, or `undefined` imposes no bound.
 *
 * @see {@linkcode Effectors}
 * @see {@linkcode State}
 * @see {@linkcode TokenType}
 *
 * @this {void}
 *
 * @param {Effectors} effects
 *  The context object used to transition the state machine
 * @param {State} ok
 *  The successful tokenization state
 * @param {TokenType | null | undefined} [type]
 *  The token type to capture whitespace as.\
 *  If omitted, whitespace will be captured without emitting a token
 * @param {number | null | undefined} [max]
 *  The maximum number of whitespace codes to consume (exclusive)
 * @return {State}
 *  The initial state
 */
function factorySpace(
  this: void,
  effects: Effectors,
  ok: State,
  type?: TokenType | null | undefined,
  max?: number | null | undefined
): State

/**
 * Tokenize whitespace.
 *
 * By default, the factory consumes character codes matched
 * by the {@linkcode whitespace} predicate.\
 * A custom matcher can be supplied through `options.test`.\
 * The {@linkcode eos} code cannot be matched.
 *
 * If no matching codes can be consumed, the factory switches to `options.nok`
 * when provided, or to `ok` otherwise, without emitting a token or consuming
 * any character codes.
 *
 * The limit counts matching character codes, not source offsets or columns.\
 * Normalized horizontal tabs and their virtual spaces each count as one code.\
 * For example, a limit of `3` permits at most two (`2`) codes to be consumed;
 * a limit of `1` permits none.\
 * A limit of `0`, `null`, or `undefined` imposes no bound.
 *
 * @see {@linkcode Effects}
 * @see {@linkcode Options}
 * @see {@linkcode State}
 * @see {@linkcode TokenFields}
 * @see {@linkcode TokenType}
 *
 * @this {void}
 *
 * @param {Effects} effects
 *  The context object used to transition the state machine
 * @param {State} ok
 *  The successful tokenization state
 * @param {Options | TokenType | null | undefined} [options]
 *  The tokenization options or the token type to capture whitespace as
 * @param {number | null | undefined} [max]
 *  The maximum number of whitespace codes to consume (exclusive)
 * @return {State}
 *  The initial state
 */
function factorySpace(
  this: void,
  effects: Effects,
  ok: State,
  options?: Options | TokenType | null | undefined,
  max?: number | null | undefined
): State {
  if (typeof options === 'string') {
    options = { max, type: options }
  } else {
    options ??= { max }
  }

  /**
   * The maximum number of spaces/tabs to tokenize.
   *
   * @const {number} limit
   */
  const limit: number = options.max ? options.max - 1 : Number.POSITIVE_INFINITY

  /**
   * The whitespace matcher.
   *
   * @const {CodeCheck} test
   */
  const test: CodeCheck = options.test ?? whitespace

  /**
   * The size of the whitespace sequence.
   *
   * @var {number} size
   */
  let size: number = 0

  return maybeWhitespace

  /**
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function maybeWhitespace(this: void, code: Code): State | undefined {
    assert(options, 'expected `options`')
    assert(typeof options === 'object', 'expected `options` object')

    // start the whitespace sequence.
    if (!eos(code) && test(code)) {
      options.type && effects.enter(options.type, options.fields)
      return insideWhitespace(code)
    }

    // no whitespace can be captured.
    return options.nok ? options.nok(code) : ok(code)
  }

  /**
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {State | undefined}
   *  The next state
   */
  function insideWhitespace(this: void, code: Code): State | undefined {
    assert(options, 'expected `options`')
    assert(typeof options === 'object', 'expected `options` object')

    // still inside the whitespace sequence.
    // the sequence length is less than the maximum.
    if (!eos(code) && test(code) && size++ < limit) {
      effects.consume(code)
      return insideWhitespace
    }

    // end the whitespace sequence.
    options.type && effects.exit(options.type)
    return ok(code)
  }
}
