/**
 * @file createTokenizer
 * @module mark-parser/createTokenizer
 */

import type { Initialize, Options, Store } from '@flex-development/mark-parser'
import {
  bos,
  eol,
  eos,
  isCode,
  isCodePoint,
  isGrapheme,
  streamBreak
} from '@flex-development/mark-util-character'
import { push, splice } from '@flex-development/mark-util-chunked'
import combineExtensions from '@flex-development/mark-util-combine-extensions'
import { resolveAll } from '@flex-development/mark-util-resolve-all'
import {
  serializeChunks,
  sliceChunks
} from '@flex-development/mark-util-serialize'
import { chars, codes, ev } from '@flex-development/mark-util-symbol'
import type {
  Attempt,
  Chunk,
  Code,
  CodePoint,
  Construct,
  ConstructRecord,
  Constructs,
  ContainerState,
  ContentType,
  Context,
  Create,
  CreateToken,
  Effects,
  Event,
  Extension,
  InitialConstruct,
  InitialConstructs,
  ParseContext,
  Place,
  Point,
  Position,
  SerializeOptions,
  State,
  Token,
  TokenFields,
  TokenInfo,
  TokenizeContext,
  TokenType,
  Writable
} from '@flex-development/mark/parse'
import { ok as assert, equal } from 'devlop'
import createDebugger from './internal/create-debugger.mts'
import createTokenFactory from './internal/create-token-factory.mts'
import isList from './internal/is-list.mts'
import toList from './internal/to-list.mts'
import type preprocess from './preprocess.mts'
import type Info from './types/info.mts'
import type ReturnHandle from './types/return-handle.mts'

export default createTokenizer

/**
 * Create a tokenizer.
 *
 * An initial construct creates a tokenizer that processes content directly.\
 * The context can tokenize via the `write` method.\
 * A record of initial constructs creates a context whose parser provides
 * child context factories for the specified content types.
 *
 * **Writing content**
 *
 * The `write` method accepts a character code, string, or list of chunks.
 *
 * To write a grapheme as one chunk, include the grapheme in a list of chunks.\
 * The eos code (`null`) can be used to signal end of stream.
 *
 * Intermediate writes return an empty event list, allowing the tokenizer to
 * continue processing content across subsequent writes.
 *
 * A stream break can be written explicitly when needed.\
 * Running out of chunks during a nonfinal write does not implicitly insert a
 * stream break into the stream.
 *
 * Both raw and preprocessed chunks can be written.\
 * Empty string chunks are not supported, however.\
 * Use {@linkcode preprocess} to process raw input before a write,
 * or explicitly represent empty string chunks with {@linkcode codes.empty}.
 *
 * @see {@linkcode Context}
 * @see {@linkcode Initialize}
 * @see {@linkcode Options}
 * @see {@linkcode Point}
 *
 * @this {void}
 *
 * @param {Initialize} initialize
 *  The initial construct, a record of initial constructs,
 *  or a function that returns either
 * @param {Partial<Options> | Point | null | undefined} [options]
 *  The tokenizer options or the point before the first character in the content
 * @return {Context}
 *  The tokenization context
 */
function createTokenizer(
  this: void,
  initialize: Initialize,
  options?: Partial<Options> | Point | null | undefined
): Context

/**
 * Create a tokenizer.
 *
 * An initial construct creates a tokenizer that processes content directly.\
 * The context can tokenize via the `write` method.\
 * A record of initial constructs creates a context whose parser provides
 * child context factories for the specified content types.
 *
 * **Writing content**
 *
 * The `write` method accepts a character code, string, or list of chunks.
 *
 * To write a grapheme as one chunk, include the grapheme in a list of chunks.\
 * The eos code (`null`) can be used to signal end of stream.
 *
 * Intermediate writes return an empty event list, allowing the tokenizer to
 * continue processing content across subsequent writes.
 *
 * A stream break can be written explicitly when needed.\
 * Running out of chunks during a nonfinal write does not implicitly insert a
 * stream break into the stream.
 *
 * Both raw and preprocessed chunks can be written.\
 * Empty string chunks are not supported, however.\
 * Use {@linkcode preprocess} to process raw input before a write,
 * or explicitly represent empty string chunks with {@linkcode codes.empty}.
 *
 * @see {@linkcode Context}
 * @see {@linkcode Initialize}
 * @see {@linkcode Options}
 *
 * @this {void}
 *
 * @param {Initialize | Options} options
 *  The initial construct, a record of initial constructs, a function that
 *  returns the initial construct or record, or the tokenizer options
 * @return {Context}
 *  The tokenization context
 */
function createTokenizer(this: void, options: Initialize | Options): Context

/**
 * Create a tokenizer.
 *
 * An initial construct creates a tokenizer that processes content directly.\
 * The context can tokenize via the `write` method.\
 * A record of initial constructs creates a context whose parser provides
 * child context factories for the specified content types.
 *
 * **Writing content**
 *
 * The `write` method accepts a character code, string, or list of chunks.
 *
 * To write a grapheme as one chunk, include the grapheme in a list of chunks.\
 * The eos code (`null`) can be used to signal end of stream.
 *
 * Intermediate writes return an empty event list, allowing the tokenizer to
 * continue processing content across subsequent writes.
 *
 * A stream break can be written explicitly when needed.\
 * Running out of chunks during a nonfinal write does not implicitly insert a
 * stream break into the stream.
 *
 * Both raw and preprocessed chunks can be written.\
 * Empty string chunks are not supported, however.\
 * Use {@linkcode preprocess} to process raw input before a write,
 * or explicitly represent empty string chunks with {@linkcode codes.empty}.
 *
 * @see {@linkcode Initialize}
 * @see {@linkcode Options}
 * @see {@linkcode TokenizeContext}
 *
 * @this {void}
 *
 * @param {Initialize | Options} initialize
 *  The initial construct, a record of initial constructs, a function that
 *  returns the initial construct or record, or the tokenizer options
 * @param {Partial<Options> | Point | null | undefined} [options]
 *  The tokenizer options or the point before the first character in the content
 * @return {TokenizeContext}
 *  The tokenization context
 */
function createTokenizer(
  this: void,
  initialize: Initialize | Options,
  options?: Partial<Options> | Point | null | undefined
): TokenizeContext {
  if ('initialize' in initialize) {
    options = initialize
    initialize = initialize.initialize
  } else if (options && 'line' in options) {
    options = { from: options, initialize: initialize }
  } else {
    options = { ...options, initialize: initialize }
  }

  assert('initialize' in options, 'expected options object')
  if (typeof initialize === 'function') initialize = initialize()

  /**
   * The debug logger.
   *
   * @const {TokenizeContext['debug']} debug
   */
  const debug: TokenizeContext['debug'] = createDebugger(options)

  /**
   * The context object used to transition the state machine.
   *
   * @const {Effects} effects
   */
  const effects: Effects = {
    attempt: constructFactory(onsuccessfulconstruct),
    check: constructFactory(onsuccessfulcheck, { check: true }),
    consume,
    enter,
    exit,
    interrupt: constructFactory(onsuccessfulcheck, { interrupt: true })
  }

  /**
   * The list of constructs with `resolveAll` handlers.
   *
   * @const {Construct[]} resolveAlls
   */
  const resolveAlls: Construct[] = []

  /**
   * The token factory.
   *
   * @const {CreateToken} token
   */
  const token: CreateToken = createTokenFactory(options)

  /**
   * The character code consumption state, used for tracking bugs.
   *
   * @var {boolean | null} consumed
   */
  let consumed: boolean | null = true

  /**
   * The expected character code, used for tracking bugs.
   *
   * @var {Code} expected
   */
  let expected: Code

  /**
   * The token stack.
   *
   * @var {Token[]} stack
   */
  let stack: Token[] = []

  /**
   * The current state.
   *
   * @var {State | undefined} state
   */
  let state: State | undefined

  /**
   * The tokenization context.
   *
   * Contains state and tools for resolving and serializing.
   *
   * @const {TokenizeContext} context
   */
  const context: TokenizeContext = Object.defineProperties({
    applySkip,
    break: options.break ?? streamBreak,
    chunks: [],
    code: codes.bos,
    currentConstruct: undefined,
    debug,
    defineSkip,
    effects,
    eol: options.eol ?? eol,
    events: [],
    hooks: {},
    now,
    parser: {} as ParseContext,
    place: { column: 1, line: 1, offset: 0, ...options.from } as Place,
    previous: codes.eos,
    serializeChunks,
    skips: {},
    sliceSerialize,
    sliceStream,
    store: {} as Store,
    token,
    write
  }, {
    applySkip: {
      configurable: true,
      enumerable: false,
      writable: true
    },
    chunks: {
      configurable: true,
      enumerable: false,
      writable: true
    },
    debug: {
      configurable: true,
      enumerable: false,
      writable: true
    },
    effects: {
      configurable: true,
      enumerable: false,
      writable: true
    },
    hooks: {
      configurable: true,
      enumerable: false,
      writable: true
    },
    place: {
      configurable: true,
      enumerable: false,
      writable: false
    },
    serializeChunks: {
      configurable: true,
      enumerable: false,
      writable: true
    },
    skips: {
      configurable: true,
      enumerable: false,
      writable: true
    },
    store: {
      configurable: true,
      enumerable: false,
      writable: true
    }
  })

  context.place._index = 0
  context.place._bufferIndex = -1
  context.place._graphIndex = -1

  context.store = store.bind(context)

  finalizeContext(context, initialize, options)

  if ('tokenize' in initialize) {
    resolveAlls.push(initialize)
    state = initialize.tokenize.call(context, effects)
  }

  return context

  /**
   * Resolve the events produced by a successful construct.
   *
   * Register its `resolveAll` handler for execution at end of stream,
   * then invoke its `resolve` and `resolveTo` handlers when provided.
   *
   * @this {void}
   *
   * @param {Construct} construct
   *  The successful construct
   * @param {Info['from']} from
   *  The last known length of the event list
   * @return {undefined}
   */
  function addResult(
    this: void,
    construct: Construct,
    from: Info['from']
  ): undefined {
    if (construct.resolveAll && !resolveAlls.includes(construct)) {
      resolveAlls.push(construct)
    }

    // resolve the events parsed by `construct.tokenize`.
    if (construct.resolve) {
      splice(
        context.events,
        from,
        context.events.length - from,
        construct.resolve(context.events.slice(from), context)
      )
    }

    // resolve events parsed from the start of content (which may include
    // other constructs) to the last one parsed by `construct.tokenize`.
    if (construct.resolveTo) {
      context.events = construct.resolveTo(context.events, context)
    }

    assert(
      /* v8 ignore next 3 */ construct.partial ||
        !context.events.length ||
        context.events[context.events.length - 1]![0] === ev.exit,
      'expected last token to end'
    )

    return void construct
  }

  /**
   * Apply the registered skip point for the current line.
   *
   * This moves the current place past an excluded line prefix without advancing
   * the position in the stream.
   *
   * @this {void}
   *
   * @return {undefined}
   */
  function applySkip(this: void): undefined {
    if (context.place.column < 2 && context.place.line in context.skips) {
      context.place.column = context.skips[context.place.line]!
      context.place.offset += context.place.column - 1
    }

    return void context.place
  }

  /**
   * Create a factory for trying constructs.
   *
   * The return handler determines whether successful tokenization produces
   * resolved events or restores the previous tokenizer state.
   *
   * @this {void}
   *
   * @param {ReturnHandle} onreturn
   *  The success callback
   * @param {Partial<TokenizeContext> | null | undefined} [fields]
   *  The fields to attach to the tokenization context
   * @return {Attempt}
   *  attempt/check/interrupt
   */
  function constructFactory(
    this: void,
    onreturn: ReturnHandle,
    fields?: Partial<TokenizeContext> | null | undefined
  ): Attempt {
    return hook

    /**
     * Handle an object mapping codes to constructs, a list of constructs,
     * or a single construct.
     *
     * @this {void}
     *
     * @param {Constructs} construct
     *  The constructs to try
     * @param {State} succ
     *  The successful tokenization state
     * @param {State | undefined} [fail]
     *  The failed tokenization state
     * @return {State}
     *  The next state
     */
    function hook(
      this: void,
      construct: Constructs,
      succ: State,
      fail?: State | undefined
    ): State {
      /**
       * The current construct.
       *
       * @var {Construct} currentConstruct
       */
      let currentConstruct: Construct

      /**
       * The internal state.
       *
       * @var {Info} info
       */
      let info: Info

      /**
       * The index of the current construct.
       *
       * @var {number} j
       */
      let j: number

      /**
       * The construct list.
       *
       * @var {Construct[]} list
       */
      let list: Construct[]

      // handle list of constructs, single construct, or map of constructs
      return 'tokenize' in construct || isList(construct)
        ? handleConstructList(toList(construct))
        : handleConstructRecord(construct)

      /**
       * Handle a list of constructs.
       *
       * @this {void}
       *
       * @param {Construct[]} constructs
       *  The list of constructs
       * @return {State}
       *  The next state
       */
      function handleConstructList(this: void, constructs: Construct[]): State {
        list = constructs
        j = 0

        if (!constructs.length) {
          assert(fail, 'expected `fail` to be given')
          return fail
        }

        assert(constructs[j], 'expected `constructs[j]`')
        return handleConstruct(constructs[j]!)
      }

      /**
       * Handle an object mapping codes to constructs.
       *
       * @this {void}
       *
       * @param {ConstructRecord} map
       *  The construct record
       * @return {State}
       *  The next state
       */
      function handleConstructRecord(this: void, map: ConstructRecord): State {
        return record

        /**
         * @this {void}
         *
         * @param {Code} code
         *  The current character code
         * @return {State | undefined}
         *  The next state
         */
        function record(this: void, code: Code): State | undefined {
          /**
           * The list of constructs to try.
           *
           * @const {Construct[]} list
           */
          const list: Construct[] = []

          // try constructs that start with a specific code point.
          if (!eos(code) && map[code]) list.push(...toList(map[code]))

          // try constructs that start with any character code.
          map.null && list.push(...toList(map.null))

          return handleConstructList(list)(code)
        }
      }

      /**
       * Handle a single construct.
       *
       * @this {void}
       *
       * @param {Construct} construct
       *  The construct
       * @return {State}
       *  The next state
       */
      function handleConstruct(this: void, construct: Construct): State {
        return start

        /**
         * @this {void}
         *
         * @param {Code} code
         *  The current character code
         * @return {State | undefined}
         *  The next state
         */
        function start(code: Code): State | undefined {
          info = context.store()
          currentConstruct = construct

          // set current construct.
          if (!construct.partial) context.currentConstruct = construct

          // always populated by defaults.
          assert(
            context.parser.constructs.disable.null,
            'expected `disable.null` to be populated'
          )

          // construct is disabled by name.
          if (
            construct.name &&
            context.parser.constructs.disable.null.includes(construct.name)
          ) {
            return nok(code)
          }

          // check if construct is disabled by guard.
          if (!context.noPrevious) {
            const { previous } = construct

            // construct is disabled by guard.
            if (previous && !previous.call(context, context.previous)) {
              return nok(code)
            }
          } else {
            // user is responsible for calling `previous`.
          }

          return construct.tokenize.call(
            // create an object w/ `context` as its prototype.
            // this allows a "live binding", which is needed for `interrupt`.
            fields ? Object.assign(Object.create(context), fields) : context,
            effects,
            ok,
            nok
          )(code)
        }
      }

      /**
       * The state to go on successful tokenization.
       *
       * @this {void}
       *
       * @param {Code} code
       *  The current character code
       * @return {State}
       *  The next state
       */
      function ok(this: void, code: Code): State {
        equal(code, expected, 'expected `code` to equal expected code')

        consumed = true
        onreturn(currentConstruct, info)

        return succ
      }

      /**
       * The state to go on failed tokenization.
       *
       * @this {void}
       *
       * @param {Code} code
       *  The current character code
       * @return {State | undefined}
       *  The next state
       */
      function nok(this: void, code: Code): State | undefined {
        assert(list, 'expected construct `list`')
        equal(code, expected, 'expected `code` to equal `expected`')

        consumed = true
        info.restore()

        if (++j < list.length) {
          assert(list[j], 'expected construct')
          return handleConstruct(list[j]!)
        }

        return fail
      }
    }
  }

  /**
   * Consume a character code and move onto the next.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The current character code
   * @return {undefined}
   */
  function consume(this: void, code: Code): undefined {
    assert(options && 'initialize' in options, 'expected options object')
    equal(code, expected, 'expected `code` to equal expected code')
    context.debug('consume: `%o`; previous: `%o`', code, context.previous)
    assert(consumed === null, 'expected unconsumed code')

    // allow users to prepare for code consumption.
    context.hooks.beforeConsume?.call(context, code, context.place)

    // apply potential skip.
    context.applySkip(code)

    /**
     * The width of {@linkcode code}.
     *
     * @const {1 | 2} width
     */
    const width: 1 | 2 = !eos(code) && code > 0xffff ? 2 : 1

    // move position in content.
    if (
      code !== codes.empty && // empty string chunk (preprocessed)
      code !== codes.virtualSpace && // virtual space
      !bos(code) && // beginning of stream
      !eos(code) // end of stream
    ) {
      if (context.eol(code)) {
        /**
         * The amount to increase the offset by.
         *
         * @const {number} k
         */
        const k: number = code === codes.carriageReturnLineFeed ? 2 : width

        context.place.line++
        context.place.column = 1
        context.place.offset += k
        context.debug('position after eol: %o', context.place)
      } else if (!context.break(code) || context.moveOnBreak) {
        context.place.column++
        context.place.offset += width
      }
    }

    // move position in list of chunks.
    if (context.place._bufferIndex < 0 && context.place._graphIndex < 0) {
      context.place._index++ // character code chunk.
    } else {
      /**
       * The current chunk.
       *
       * @const {Chunk | undefined} chunk
       */
      const chunk: Chunk | undefined = context.chunks[context.place._index]

      assert(chunk !== undefined, 'expected `chunks[place._index]`')
      assert(!isCode(chunk), 'did not expect character code chunk')

      if (typeof chunk === 'string') {
        assert(context.place._bufferIndex >= 0, 'expected valid `_bufferIndex`')
        assert(context.place._graphIndex < 0, 'expected valid `_graphIndex`')

        // move position in string by width of current code.
        context.place._bufferIndex += width

        // at end of string chunk.
        // points with non-negative `_bufferIndex` values reference strings.
        if (context.place._bufferIndex === chunk.length) {
          context.place._index++
          context.place._bufferIndex = -1
        }
      } else {
        assert(context.place._graphIndex >= 0, 'expected valid `_graphIndex`')
        assert(context.place._bufferIndex < 0, 'expected valid `_bufferIndex`')

        // move position in grapheme.
        context.place._graphIndex++

        // at end of grapheme chunk.
        // points with non-negative `_graphIndex` values reference graphemes.
        if (context.place._graphIndex === chunk.length) {
          context.place._index++
          context.place._graphIndex = -1
        }
      }
    }

    // mark `code` as consumed.
    consumed = true

    // `code` is now the previous character code.
    context.previous = code

    // perform lookahead to get current character code.
    context.code = peek()
    context.debug('context.code: `%o`', context.code)

    // allow users to do something after `code` consumption.
    context.hooks.afterConsume?.call(context, code, context.place)

    return void code
  }

  /**
   * Create a tokenizer factory.
   *
   * @this {void}
   *
   * @param {ContentType} contentType
   *  The content type
   * @return {Create}
   *  The tokenizer factory
   */
  function creator(this: void, contentType: ContentType): Create {
    return create

    /**
     * @this {void}
     *
     * @param {Point | null | undefined} [from]
     *  Where to start the tokenizer
     * @return {TokenizeContext}
     *  The new tokenization context
     */
    function create(
      this: void,
      from?: Point | null | undefined
    ): TokenizeContext {
      assert(options && 'initialize' in options, 'expected options object')
      assert(contentType in initialize, 'expected initial construct record')

      return createTokenizer({
        ...options,
        debug: context.debug.namespace + chars.colon + contentType,
        /**
         * @this {void}
         *
         * @param {TokenizeContext} self
         *  The base tokenization context
         * @param {InitialConstruct | Partial<InitialConstructs>} initialize
         *  The initial construct, or the record of initial constructs
         * @return {undefined}
         */
        finalizeContext(
          this: void,
          self: TokenizeContext,
          initialize: InitialConstruct | Partial<InitialConstructs>
        ): undefined {
          assert('tokenize' in initialize, 'expected initial construct')

          Object.defineProperties(self, {
            contentType: {
              configurable: false,
              enumerable: true,
              value: contentType,
              writable: false
            },
            hooks: {
              configurable: true,
              enumerable: true,
              value: context.hooks,
              writable: true
            },
            parent: {
              configurable: true,
              enumerable: false,
              value: context,
              writable: true
            },
            parser: {
              configurable: true,
              enumerable: true,
              value: context.parser,
              writable: false
            }
          })

          return void options.finalizeContext?.(self, initialize)
        },
        from: from ?? options.from,
        initialize: (initialize as InitialConstructs)[contentType]
      })
    }
  }

  /**
   * Define a skip point.
   *
   * Where a line starts after a prefix can be defined here.
   *
   * When the tokenizer moves after consuming a line ending corresponding to
   * the line number in the given point, the tokenizer shifts past the prefix
   * based on the column in the shifted point.
   *
   * @this {void}
   *
   * @param {Point} point
   *  The skip point
   * @return {undefined}
   */
  function defineSkip(this: void, point: Point): undefined {
    context.skips[point.line] = point.column
    return void context.debug('position: define skip: `%j`', point)
  }

  /**
   * Start a new token.
   *
   * @this {void}
   *
   * @param {TokenType} type
   *  The token type
   * @param {TokenFields | null | undefined} [fields]
   *  The token fields
   * @return {Token}
   *  The open token
   */
  function enter(
    this: void,
    type: TokenType,
    fields?: TokenFields | null | undefined
  ): Token {
    fields ??= {}

    // allow users to do something before entering a token.
    context.hooks.beforeEnter?.call(context, type, fields)

    // apply potential skip.
    context.applySkip()

    /**
     * Where the token starts.
     *
     * @const {Place} start
     */
    const start: Place = context.now()

    /**
     * The token info.
     *
     * @const {TokenInfo} info
     */
    const info: TokenInfo = Object.assign(fields as TokenInfo, { start })

    /**
     * The new token.
     *
     * @const {Token} token
     */
    const token: Token = context.token(type, info)

    assert(typeof type === 'string', 'expected `type` to be a string')
    assert(type.length > 0, 'expected `type` to be a non-empty string')

    // add enter event and push `token` onto the `stack`.
    context.events.push([ev.enter, token, context])
    stack.push(token)
    context.debug('enter: `%s`; %o', type, token.start)

    // allow users to do something after entering `token`.
    context.hooks.afterEnter?.call(context, token)

    return token
  }

  /**
   * Close an open token.
   *
   * @this {void}
   *
   * @param {TokenType} type
   *  The token type
   * @return {Token}
   *  The closed token
   */
  function exit(this: void, type: TokenType): Token {
    assert(typeof type === 'string', 'expected `type` to be a string')
    assert(type.length > 0, 'expected `type` to be a non-empty string')

    /**
     * The token to close.
     *
     * @const {Token | undefined} token
     */
    const token: Token | undefined = stack.pop()

    assert(token, 'cannot exit without open token')
    assert(type === token.type, 'expected exit token to match current token')

    // allow users to do something before exiting `token`.
    context.hooks.beforeExit?.call(context, token)

    // close token.
    token.end = context.now()

    // error if empty tokens are disallowed (development only).
    if (context.noEmptyTokens) {
      assert(!isEmptyToken(token), 'expected non-empty token (`' + type + '`)')
    }

    // add exit event.
    context.events.push([ev.exit, token, context])
    context.debug('exit: `%s`; %o', token.type, token.end)

    // allow users to do something after exiting `token`.
    context.hooks.afterExit?.call(context, token)

    return token
  }

  /**
   * Finalize the tokenization context.
   *
   * @this {void}
   *
   * @param {TokenizeContext} context
   *  The base tokenization context
   * @param {InitialConstruct | Partial<InitialConstructs>} initialize
   *  The initial construct, or the record of initial constructs
   * @param {Partial<Options>} options
   *  The tokenizer options
   * @return {undefined}
   *  Nothing
   */
  function finalizeContext(
    this: void,
    context: TokenizeContext,
    initialize: InitialConstruct | Partial<InitialConstructs>,
    options: Partial<Options>
  ): undefined {
    /**
     * The base syntax extension.
     *
     * @const {Extension} extension
     */
    const extension: Extension = { disable: { null: [] } }

    // combine extensions.
    context.parser.constructs = combineExtensions(extension, options.extensions)

    // add content-level tokenizers.
    if (!Object.prototype.hasOwnProperty.call(initialize, 'tokenize')) {
      for (const ct in initialize) {
        Object.assign(context.parser, { [ct]: creator(ct as ContentType) })
        if (ct in context.parser.constructs) continue
        Object.assign(context.parser.constructs, { [ct]: {} })
      }
    }

    return void options.finalizeContext?.(context, initialize)
  }

  /**
   * Check if `token` is empty.
   *
   * A token is empty if it spans no character codes in the chunk stream.
   *
   * > 👉 **Note**: Zero-width tokens are not necessarily empty.
   *
   * @this {void}
   *
   * @param {Token} token
   *  The token to check
   * @return {boolean}
   *  Whether `token` is empty
   */
  function isEmptyToken(this: void, token: Token): boolean {
    const { end, start } = token

    // normalize uninitialized chunk-relative indices when comparing positions.
    return (
      start._index === end._index &&
      Math.max(0, start._bufferIndex) === Math.max(0, end._bufferIndex) &&
      Math.max(0, start._graphIndex) === Math.max(0, end._graphIndex)
    )
  }

  /**
   * Deal with one character code.
   *
   * @this {void}
   *
   * @param {Code} code
   *  The character code to handle
   * @return {undefined}
   */
  function go(this: void, code: Code): undefined {
    assert(consumed, `expected code \`${code}\` to be consumed`)

    consumed = null // mark the next character code as unconsumed.
    context.debug('go: `%o`, %j', code, /* v8 ignore next */ state?.name)

    expected = code // capture the code that constructs are expected to consume.
    context.code = expected // sync the context with the current character code.

    // go to the next state.
    assert(typeof state === 'function', 'expected state function')
    return state = state(code), void code
  }

  /**
   * Get the current place in the content.
   *
   * @this {void}
   *
   * @return {Place}
   *  The current point
   */
  function now(this: void): Place {
    return {
      line: context.place.line, // eslint-disable-next-line sort-keys
      column: context.place.column,
      offset: context.place.offset, // eslint-disable-next-line sort-keys
      _index: context.place._index, // eslint-disable-next-line sort-keys
      _bufferIndex: context.place._bufferIndex,
      _graphIndex: context.place._graphIndex
    }
  }

  /**
   * Restore state after a check.
   *
   * @this {void}
   *
   * @param {Construct} construct
   *  The successful construct
   * @param {Pick<Info, 'restore'>} info
   *  Info passed around
   * @return {undefined}
   */
  function onsuccessfulcheck(
    this: void,
    construct: Construct,
    info: Pick<Info, 'restore'>
  ): undefined {
    return void info.restore()
  }

  /**
   * Handle a successful construct.
   *
   * @this {void}
   *
   * @param {Construct} construct
   *  The successful construct
   * @param {Info} info
   *  Info passed around
   * @return {undefined}
   */
  function onsuccessfulconstruct(
    this: void,
    construct: Construct,
    info: Info
  ): undefined {
    return void addResult(construct, info.from)
  }

  /**
   * Get the next character code without changing the position of the tokenizer.
   *
   * @this {void}
   *
   * @return {Code}
   *  The peeked character code
   */
  function peek(this: void): Code {
    assert(options && 'initialize' in options, 'expected options object')

    /**
     * The peeked character code.
     *
     * @var {Code} code
     */
    let code: Code | undefined

    if (context.place._index < context.chunks.length) {
      /**
       * The current chunk.
       *
       * @const {Chunk | undefined} chunk
       */
      const chunk: Chunk | undefined = context.chunks[context.place._index]

      assert(chunk !== undefined, 'expected `chunk`')

      if (typeof chunk === 'string') { // inside string chunk.
        assert(context.place._graphIndex < 0, 'expected non-grapheme chunk')
        code = chunk.codePointAt(Math.max(0, context.place._bufferIndex))
      } else if (Array.isArray(chunk)) { // inside grapheme chunk.
        assert(context.place._bufferIndex < 0, 'expected non-string chunk')
        code = chunk[Math.max(0, context.place._graphIndex)]
      } else { // inside character code chunk.
        assert(context.place._bufferIndex < 0, 'expected non-string chunk')
        assert(context.place._graphIndex < 0, 'expected non-grapheme chunk')
        code = chunk
      }

      assert(isCode(code), 'expected `code`')
      return code
    }

    if (eos(context.chunks.at(-1))) return codes.eos
    return options.breakcode ?? codes.break
  }

  /**
   * Get the text that spans a token (or location).
   *
   * @this {void}
   *
   * @param {Position} range
   *  The position in stream
   * @param {SerializeOptions | boolean | null | undefined} [options]
   *  Options for serializing or whether to expand tabs
   * @return {string}
   *  The serialized slice
   */
  function sliceSerialize(
    this: void,
    range: Position,
    options?: SerializeOptions | boolean | null | undefined
  ): string {
    if (typeof options === 'boolean' || !options) {
      options = { expandTabs: options }
    }

    return context.serializeChunks(context.sliceStream(range), {
      ...options,
      break: options.break ?? context.break
    })
  }

  /**
   * Get the chunks that span a token (or location).
   *
   * @this {void}
   *
   * @param {Position} range
   *  The position in stream
   * @return {Chunk[]}
   *  The chunks in stream spanning `range`
   */
  function sliceStream(this: void, range: Position): Chunk[] {
    return sliceChunks(context.chunks, range)
  }

  /**
   * Store internal state.
   *
   * @this {TokenizeContext}
   *
   * @return {Info}
   *  Info passed around
   */
  function store(this: TokenizeContext): Info {
    // allow users to do something before storing internal state.
    this.hooks.beforeStore?.call(this)

    /**
     * The tokenization context.
     *
     * @const {TokenizeContext} self
     */
    const self: TokenizeContext = this

    /**
     * The current character code.
     *
     * @const {Code} code
     */
    const code: Code = self.code

    /**
     * The current construct.
     *
     * @const {Construct | null | undefined} construct
     */
    const construct: Construct | null | undefined = self.currentConstruct

    /**
     * The current container state.
     *
     * @const {ContainerState | null | undefined} containerState
     */
    const containerState: ContainerState | null | undefined =
      self.copyContainerState && self.containerState
        ? structuredClone(self.containerState)
        : self.containerState

    /**
     * The current number of events.
     *
     * @const {number} from
     */
    const from: number = self.events.length

    /**
     * The current point.
     *
     * @const {Place} lastPlace
     */
    const lastPlace: Place = self.now()

    /**
     * The current token stack.
     *
     * @const {Token[]} lastStack
     */
    const lastStack: Token[] = [...stack]

    /**
     * The previous character code.
     *
     * @const {Code} previous
     */
    const previous: Code = self.previous

    // allow users to do something after storing internal state.
    self.hooks.afterStore?.call(self)

    return { from, restore }

    /**
     * Restore internal state.
     *
     * @this {void}
     *
     * @return {undefined}
     */
    function restore(this: void): undefined {
      self.hooks.beforeRestore?.call(self)

      Object.assign(self.place, lastPlace)

      self.code = code
      self.previous = previous

      self.containerState = containerState
      self.currentConstruct = construct
      self.events.length = from

      stack = lastStack

      self.hooks.afterRestore?.call(self)
      return void self.debug('restore: %o', self.place)
    }
  }

  /**
   * Main loop to walk through chunks.
   *
   * > 👉 **Note**: {@linkcode consume} modifies `_bufferIndex`, `_graphIndex`,
   * > and `_index` in {@linkcode context.place} to advance the loop until end
   * > of stream.
   *
   * @this {void}
   *
   * @return {undefined}
   */
  function tokenize(this: void): undefined {
    /**
     * The index of the current chunk.
     *
     * @var {number} chunkIndex
     */
    let chunkIndex: number

    while (context.place._index < context.chunks.length) {
      chunkIndex = context.place._index // capture the current chunk index.

      /**
       * The current chunk.
       *
       * @const {Chunk | undefined} chunk
       */
      const chunk: Chunk | undefined = context.chunks[context.place._index]

      // deal with character code chunk.
      if (isCode(chunk)) {
        go(chunk)
        continue
      }

      /**
       * The current code point in the current grapheme or string chunk.
       *
       * @var {CodePoint | undefined} code
       */
      let code: CodePoint | undefined

      // deal with string chunk.
      if (typeof chunk === 'string') {
        // normalize buffer index to loop through string chunk.
        // note: no tests cover resuming in the middle of a grapheme,
        // but there are tests covering resuming in the middle of a string.
        // so unlike the `_graphIndex` normalization logic below,
        // a conditional is used here to audit the tokenizer's execution paths.
        if (context.place._bufferIndex < 0) context.place._bufferIndex = 0

        // loop through string chunk to deal with character codes.
        // the current `_bufferIndex` is used to get the current code point.
        while (
          context.place._index === chunkIndex &&
          context.place._bufferIndex < chunk.length
        ) {
          code = chunk.codePointAt(context.place._bufferIndex)
          assert(isCodePoint(code), 'expected `chunk[place._bufferIndex]`')
          go(code)
        }

        // move onto the next chunk.
        continue
      }

      // deal with grapheme chunk.
      assert(Array.isArray(chunk), 'expected grapheme chunk')

      // normalize grapheme index before looping through grapheme chunk.
      // note: no tests cover resuming in the middle of a grapheme.
      // this is a known coverage gap, however, so unlike the `_bufferIndex`
      // normalization logic above, a conditional is not used here.
      context.place._graphIndex = Math.max(0, context.place._graphIndex)

      // loop through grapheme chunk to deal with character codes.
      // the current `_graphIndex` is used to get the current code point.
      while (
        context.place._index === chunkIndex &&
        context.place._graphIndex < chunk.length
      ) {
        code = chunk[context.place._graphIndex]
        assert(isCodePoint(code), 'expected `chunk[place._graphIndex]`')
        go(code)
      }
    }

    return void state
  }

  /**
   * Write a slice of chunks.
   *
   * The eos code (`null`) can be used to signal end of stream.\
   * Intermediate writes return an empty event list, allowing the tokenizer to
   * continue processing content across subsequent writes.
   *
   * Empty string chunks are not supported.\
   * Use {@linkcode preprocess} to process raw input before a write,
   * or explicitly represent empty string chunks with {@linkcode codes.empty}.
   *
   * @this {void}
   *
   * @param {Writable} slice
   *  The chunk or list of chunks to write
   * @return {Event[]}
   *  The list of events if at the end of stream, otherwise an empty array
   */
  function write(this: void, slice: Writable): Event[] {
    /**
     * The chunks to add.
     *
     * @const {Chunk[]} chunks
     */
    const chunks: Chunk[] = [...toList(slice)]

    // validate chunks before adding them to stream.
    for (const chunk of chunks) {
      assert(
        typeof chunk === 'string' || isCode(chunk) || isGrapheme(chunk),
        'expected `chunk` to be a character code, grapheme, or string'
      )
    }

    // add new chunks.
    context.chunks = push(context.chunks, chunks)

    // run constructs on new chunks.
    tokenize()

    // exit if not done, resolvers might change stuff.
    if (!eos(context.chunks.at(-1))) return []

    // resolve events.
    assert('tokenize' in initialize, 'expected initial construct')
    addResult(initialize, 0)
    context.events = resolveAll(resolveAlls, context.events, context)

    return context.events
  }
}
