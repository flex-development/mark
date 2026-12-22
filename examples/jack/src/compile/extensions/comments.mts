/**
 * @file Extensions - comments
 * @module examples/jack/compile/extensions/comments
 */

import { nt, tt } from '@flex-development/jack/symbol'
import type { Token } from '@flex-development/mark/parse'
import type {
  Buffer,
  Closer,
  CompileContext,
  Extension,
  Node,
  Opener
} from '@flex-development/mark/tree'
import {
  enterdata,
  exitdata
} from '@flex-development/mdast-util-from-markdown/handles'
import { ok } from 'devlop'
import {
  comment,
  commentCloser,
  commentLinePrefix,
  commentMarker,
  commentOpener,
  commentPadding,
  lineEnding,
  linePrefix
} from '../creators.mts'
import markdown from './markdown.mts'

export default comments

/**
 * Create the comments AST extension.
 *
 * @this {void}
 *
 * @param {Opener} opener
 *  Create an `enter` event handler
 * @param {Closer} closer
 *  Create an `exit` event handler
 * @param {Buffer} buffer
 *  Start capturing output into a `fragment`
 * @return {[Extension, Extension]}
 *  The extension list
 */
function comments(
  this: void,
  opener: Opener,
  closer: Closer,
  buffer: Buffer
): [Extension, Extension] {
  return [
    markdown(opener, closer, buffer),
    {
      canContainEols: [nt.fragment],
      enter: {
        [tt.comment]: opener(comment, entercomment),
        [tt.commentCloser]: opener(commentCloser),
        [tt.commentLinePrefix]: opener(commentLinePrefix),
        [tt.commentMarker]: opener(commentMarker, entercommentmarker),
        [tt.commentOpener]: opener(commentOpener),
        [tt.commentPadding]: opener(commentPadding),
        [tt.lineEndingBlank]: enterlineending,
        [tt.lineEnding]: enterlineending,
        [tt.linePrefix]: enterlineprefix
      },
      exit: {
        [tt.commentCloser]: closer(),
        [tt.commentLinePrefix]: closer(),
        [tt.commentMarker]: closer(),
        [tt.commentOpener]: closer(),
        [tt.commentPadding]: closer(),
        [tt.comment]: closer(exitcomment),
        [tt.lineEndingBlank]: exitlineending,
        [tt.lineEnding]: exitlineending,
        [tt.linePrefix]: exitlineprefix
      }
    }
  ]
}

/**
 * Enter a comment.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function entercomment(this: CompileContext, token: Token): undefined {
  ok(token.type === tt.comment, 'expected `comment` token')
  this.data.comment = true
  return void token
}

/**
 * Enter a comment marker.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function entercommentmarker(this: CompileContext, token: Token): undefined {
  ok(token.type === tt.commentMarker, 'expected `commentMarker` token')

  /**
   * The last node on the stack.
   *
   * @const {Node | undefined} tail
   */
  const tail: Node | undefined = this.stack.at(-1)

  ok(tail, 'expected node on stack')
  ok(tail.type === token.type, 'expected `commentMarker` node')

  /**
   * Whether we're inside fenced or indented code.
   *
   * @const {boolean} code
   */
  const code: boolean = this.stack.length >= 4 &&
    this.stack.at(-2)!.type === nt.commentLinePrefix &&
    this.stack.at(-3)!.type === nt.fragment &&
    this.stack.at(-4)!.type === nt.code

  // serialize the marker if we're not inside a code block.
  if (!code) tail.value = this.sliceSerialize(token)

  return void token
}

/**
 * Enter a line ending.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function enterlineending(this: CompileContext, token: Token): undefined {
  /**
   * The last node on the stack.
   *
   * @const {Node | undefined} tail
   */
  const tail: Node | undefined = this.stack.at(-1)

  /**
   * The last parent node on the stack.
   *
   * @const {Node | undefined} parent
   */
  const parent: Node | undefined = this.stack.at(-2)

  ok(tail, 'expected node on stack')

  if (tail.type === nt.root || parent && 'children' in parent) {
    this.enter(lineEnding(), token)
  }

  return void token
}

/**
 * Enter a line prefix.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function enterlineprefix(this: CompileContext, token: Token): undefined {
  /**
   * The last node on the stack.
   *
   * @const {Node | undefined} tail
   */
  const tail: Node | undefined = this.stack.at(-1)

  /**
   * The last parent node on the stack.
   *
   * @const {Node | undefined} parent
   */
  const parent: Node | undefined = this.stack.at(-2)

  ok(tail, 'expected node on stack')

  if (tail.type === nt.root || parent && 'children' in parent) {
    this.enter(linePrefix(), token)
  }

  return void token
}

/**
 * Exit a comment.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function exitcomment(this: CompileContext, token: Token): undefined {
  ok(token.type === tt.comment, 'expected `comment` token')
  delete this.data.comment
  return void token
}

/**
 * Exit a line ending.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function exitlineending(this: CompileContext, token: Token): undefined {
  /**
   * The last node on the stack.
   *
   * @const {Node | undefined} tail
   */
  const tail: Node | undefined = this.stack.at(-1)

  ok(tail, 'expected node on stack')

  /* v8 ignore else -- @preserve */
  if (tail.type === nt.break) {
    this.exit(token)
  } else if (this.config.canContainEols.includes(tail.type)) {
    enterdata.call(this, token)
    exitdata.call(this, token)
  }

  return void token
}

/**
 * Exit a line prefix.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function exitlineprefix(this: CompileContext, token: Token): undefined {
  /**
   * The last node on the stack.
   *
   * @const {Node | undefined} tail
   */
  const tail: Node | undefined = this.stack.at(-1)

  ok(tail, 'expected node on stack')

  /* v8 ignore else -- @preserve */
  if (tail.type === nt.linePrefix) {
    this.exit(token)
  } else if (tail.type === nt.fragment) {
    enterdata.call(this, token)
    exitdata.call(this, token)
  }

  return void token
}
