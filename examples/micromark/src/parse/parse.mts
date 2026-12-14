/**
 * @file parse
 * @module examples/micromark/parse
 */

import { createTokenizer } from '@flex-development/mark-parser'
import combineExtensions from '@flex-development/mark-util-combine-extensions'
import { codes } from '@flex-development/mark-util-symbol'
import type {
  InitialConstructs,
  NormalizedExtension,
  ParseContext,
  TokenizeContext
} from '@flex-development/mark/parse'
import type { Options } from '@flex-development/micromark/parse'
import { constants } from '@flex-development/micromark/symbol'
import markdown from './extensions/markdown.mts'
import { content, document, flow, string, text } from './initialize/index.mts'

export default parse

/**
 * Create a parser.
 *
 * Tokenizers deal with one content type.\
 * The parser is the object dealing with it all.
 *
 * @see {@linkcode Options}
 * @see {@linkcode ParseContext}
 *
 * @this {void}
 *
 * @param {Options | null | undefined} [options]
 *  The parse options
 * @return {ParseContext}
 *  The parse context
 */
function parse(
  this: void,
  options?: Options | null | undefined
): ParseContext {
  /**
   * The tokenization context.
   *
   * @const {TokenizeContext} context
   */
  const context: TokenizeContext = createTokenizer({
    debug: 'micromark',
    extensions,
    finalizeContext,
    from: options?.from,
    initialize
  })

  return context.parser

  /**
   * Create an extension.
   *
   * @this {void}
   *
   * @return {NormalizedExtension}
   *  The new extension
   */
  function extensions(this: void): NormalizedExtension {
    return combineExtensions(markdown, options?.extensions)
  }

  /**
   * Finalize the tokenization context.
   *
   * @this {void}
   *
   * @param {TokenizeContext} self
   *  The base tokenization context
   * @return {undefined}
   */
  function finalizeContext(this: void, self: TokenizeContext): undefined {
    if (typeof self.parser.defined === 'undefined') self.parser.defined = []
    if (typeof self.parser.lazy === 'undefined') self.parser.lazy = {}

    if (self.contentType) {
      self.debug.namespace = `micromark:${self.contentType}`
      self.code = codes.eos
      self.previous = codes.eos
      self.noEmptyTokens = true
      self.noPrevious = true
    }

    return void self
  }

  /**
   * Create a record of initial constructs.
   *
   * @this {void}
   *
   * @return {InitialConstructs}
   *  The record of initial constructs
   */
  function initialize(this: void): InitialConstructs {
    /**
     * The record of initial constructs.
     *
     * @const {InitialConstructs} constructs
     */
    const constructs: InitialConstructs = {} as InitialConstructs

    // register initializers.
    constructs[constants.contentTypeDocument] = document
    constructs[constants.contentTypeFlow] = flow
    constructs[constants.contentTypeContent] = content
    constructs[constants.contentTypeText] = text
    constructs[constants.contentTypeString] = string

    return constructs
  }
}
