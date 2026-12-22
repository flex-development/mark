/**
 * @file Constructs - initialize
 * @module mark-parser/constructs/initialize
 */

import type {
  Code,
  Constructs,
  ContentType,
  Effects,
  InitialConstruct,
  State,
  TokenizeContext
} from '@flex-development/mark/parse'

export default initialize

/**
 * Create an initial construct.
 *
 * The returned construct repeatedly attempts matching constructs.\
 * If no construct matches, the current character code is consumed without
 * producing a token.\
 * Omit `constructs` to consume the stream without creating tokens.
 *
 * > 👉 **Note**: A successful construct must make progress when used with this
 * > initializer.\
 * > Use a custom initial construct when your grammar requires more control over
 * > construct selection, fallback, or stream termination.
 *
 * @see {@linkcode Constructs}
 * @see {@linkcode ContentType}
 * @see {@linkcode InitialConstruct}
 *
 * @this {void}
 *
 * @param {Constructs | ContentType | null | undefined} [constructs]
 *  The construct(s) to try
 *  or the name of a content type whose constructs should be tried
 * @param {Partial<InitialConstruct> | null | undefined} [data]
 *  The initial construct data
 * @return {InitialConstruct}
 *  The initial construct
 */
function initialize(
  this: void,
  constructs?: Constructs | ContentType | null | undefined,
  data?: Partial<InitialConstruct> | null | undefined
): InitialConstruct {
  return { ...data, tokenize: tokenizeInitial }

  /**
   * Set up a state machine to handle character codes streaming in.
   *
   * @this {TokenizeContext}
   *
   * @param {Effects} effects
   *  The context object to transition state machine
   * @return {State}
   *  The initial state
   */
  function tokenizeInitial(this: TokenizeContext, effects: Effects): State {
    /**
     * The tokenization context.
     *
     * @const {TokenizeContext} self
     */
    const self: TokenizeContext = this

    return attempt

    /**
     * Try {@linkcode constructs}.
     *
     * @this {void}
     *
     * @param {Code} code
     *  The current character code
     * @return {State | undefined}
     *  The next state
     */
    function attempt(this: void, code: Code): State | undefined {
      /**
       * The constructs to try.
       *
       * @const {Constructs | null | undefined} pack
       */
      const pack: Constructs | null | undefined = typeof constructs === 'string'
        ? self.parser.constructs[constructs]
        : constructs

      return effects.attempt(pack ?? [], attempt, eat)(code)
    }

    /**
     * Consume `code` and retry {@linkcode constructs}.
     *
     * @this {void}
     *
     * @param {Code} code
     *  The current character code
     * @return {State | undefined}
     *  The next state
     */
    function eat(this: void, code: Code): State | undefined {
      return effects.consume(code), attempt
    }
  }
}
