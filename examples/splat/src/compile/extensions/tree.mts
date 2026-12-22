/**
 * @file extension
 * @module examples/splat/compile/extension
 */

import type { Token } from '@flex-development/mark/parse'
import type {
  Closer,
  CompileContext,
  Extension,
  Node,
  Opener
} from '@flex-development/mark/tree'
import type { HexEscape, UnicodeEscape } from '@flex-development/splat/ast'
import { nt, tt } from '@flex-development/splat/symbol'
import { ok } from 'devlop'
import {
  bracketExpression,
  characterClass,
  characterEscape,
  collatingSymbol,
  controlCharacter,
  digit,
  equivalenceClass,
  globstar,
  hexEscape,
  letter,
  lineEnding,
  negation,
  nulEscape,
  punctuationMark,
  rangeEnd,
  rangeExpression,
  rangeStart,
  segment,
  text,
  unicodeEscape,
  whitespace,
  wildcard
} from '../creators.mts'

export default tree

/**
 * Create the AST extension.
 *
 * @this {void}
 *
 * @param {Opener} opener
 *  Create an `enter` event handler
 * @param {Closer} closer
 *  Create an `exit` event handler
 * @return {Extension}
 *  The extension
 */
function tree(this: void, opener: Opener, closer: Closer): Extension {
  return {
    enter: {
      [tt.asterisk]: enterasterisk,
      [tt.bracketExpression]: opener(bracketExpression),
      [tt.bracketNegation]: opener(negation, enterliteral),
      [tt.characterClassValue]: enterliteral,
      [tt.characterClass]: opener(characterClass),
      [tt.characterEscapeValue]: enterescapevalue,
      [tt.characterEscape]: entercharacterescape,
      [tt.collatingSymbolValue]: enterliteral,
      [tt.collatingSymbol]: opener(collatingSymbol),
      [tt.controlCharacter]: opener(controlCharacter, enterliteral),
      [tt.data]: opener(text, enterliteral),
      [tt.digit]: opener(digit, enterdigit),
      [tt.equivalenceClassValue]: enterliteral,
      [tt.equivalenceClass]: opener(equivalenceClass),
      [tt.hexEscapeValue]: enterescapevalue,
      [tt.hexEscape]: opener(hexEscape),
      [tt.letter]: opener(letter, enterliteral),
      [tt.lineEnding]: opener(lineEnding),
      [tt.nulEscape]: opener(nulEscape),
      [tt.patternNegation]: opener(negation, enterliteral),
      [tt.punctuationMark]: opener(punctuationMark, enterliteral),
      [tt.questionMark]: opener(wildcard, enterliteral),
      [tt.rangeEnd]: opener(rangeEnd),
      [tt.rangeExpression]: opener(rangeExpression),
      [tt.rangeStart]: opener(rangeStart),
      [tt.segment]: opener(segment),
      [tt.unicodeEscapeValue]: enterescapevalue,
      [tt.unicodeEscape]: opener(unicodeEscape),
      [tt.whitespace]: opener(whitespace, enterliteral)
    },
    exit: {
      [tt.asterisk]: closer(),
      [tt.bracketExpression]: closer(),
      [tt.bracketNegation]: closer(),
      [tt.characterClass]: closer(),
      [tt.characterEscape]: exitcharacterescape,
      [tt.collatingSymbol]: closer(),
      [tt.controlCharacter]: closer(),
      [tt.data]: closer(),
      [tt.digit]: closer(),
      [tt.equivalenceClass]: closer(),
      [tt.hexEscape]: closer(),
      [tt.letter]: closer(),
      [tt.lineEnding]: closer(),
      [tt.nulEscape]: closer(),
      [tt.patternNegation]: closer(),
      [tt.punctuationMark]: closer(),
      [tt.questionMark]: closer(),
      [tt.rangeEnd]: closer(),
      [tt.rangeExpression]: closer(),
      [tt.rangeStart]: closer(),
      [tt.segment]: closer(),
      [tt.unicodeEscape]: closer(),
      [tt.whitespace]: closer()
    }
  }
}

/**
 * Enter an asterisk run.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function enterasterisk(this: CompileContext, token: Token): undefined {
  ok(token.type === tt.asterisk, 'expected `asterisk` token')
  ok(token.globstar || token.wildcard, 'expected globstar or wildcard token')

  // create a globstar or wildcard node.
  this.enter(token.globstar ? globstar() : wildcard(), token)

  // serialize the wildcard.
  if (token.wildcard) enterliteral.call(this, token)

  return void token
}

/**
 * Enter a character escape sequence.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function entercharacterescape(this: CompileContext, token: Token): undefined {
  /**
   * The last node on the stack.
   *
   * @const {Node | undefined} tail
   */
  const tail: Node | undefined = this.stack.at(-1)

  ok(tail, 'expected node on stack')
  if (!tail.type.endsWith('Escape')) this.enter(characterEscape(token), token)

  return void token
}

/**
 * Enter a digit.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function enterdigit(this: CompileContext, token: Token): undefined {
  ok(token.type === tt.digit, 'expected `digit` token')

  /**
   * The last node on the stack.
   *
   * @const {Node | undefined} tail
   */
  const tail: Node | undefined = this.stack.at(-1)

  ok(tail, 'expected node on stack')
  ok(tail.type === token.type, 'expected `digit` node')

  tail.value = +this.sliceSerialize(token)
  return void token
}

/**
 * Enter an escape sequence value.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function enterescapevalue(this: CompileContext, token: Token): undefined {
  /**
   * The last node on the stack.
   *
   * @const {Node | undefined} tail
   */
  const tail: Node | undefined = this.stack.at(-1)

  ok(tail, 'expected node on stack')
  ok('value' in tail, 'expected literal node')

  // signal malformed escape or serialize the escape sequence value.
  if (token.malformed) {
    Object.assign(tail, { malformed: token.malformed })
    tail.value = this.sliceSerialize(token)
  } else if (!(tail as HexEscape | UnicodeEscape).malformed) {
    tail.value = this.sliceSerialize(token)
  }

  return void token
}

/**
 * Enter a literal.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function enterliteral(this: CompileContext, token: Token): undefined {
  /**
   * The last node on the stack.
   *
   * @const {Node | undefined} tail
   */
  const tail: Node | undefined = this.stack.at(-1)

  ok(tail, 'expected node on stack')
  ok('value' in tail, 'expected literal node')

  tail.value = this.sliceSerialize(token, tail.type === nt.whitespace)
  return void token
}

/**
 * Exit a character escape sequence.
 *
 * @internal
 *
 * @this {CompileContext}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {undefined}
 */
function exitcharacterescape(this: CompileContext, token: Token): undefined {
  if (this.stack.at(-1)?.type === nt.characterEscape) this.exit(token)
  return void token
}
