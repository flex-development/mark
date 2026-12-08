/**
 * @file creators
 * @module examples/splat/compile/creators
 */

import { chars } from '@flex-development/mark-util-symbol'
import type { Token } from '@flex-development/mark/parse'
import type {
  BracketExpression,
  Break,
  CharacterClass,
  CharacterEscape,
  CollatingSymbol,
  ControlCharacter,
  Digit,
  EquivalenceClass,
  Globstar,
  HexEscape,
  Letter,
  Negation,
  NulEscape,
  PunctuationMark,
  RangeEnd,
  RangeExpression,
  RangeStart,
  Segment,
  SerializedNegationMarker,
  SerializedWildcard,
  Text,
  UnicodeEscape,
  Whitespace,
  Wildcard
} from '@flex-development/splat/ast'
import { nt, tt } from '@flex-development/splat/symbol'
import { u } from '@flex-development/unist-util-builder'
import { ok } from 'devlop'

export {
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
}

/**
 * Create a bracket expression.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {BracketExpression}
 *  The new node
 */
function bracketExpression(this: void, token: Token): BracketExpression {
  ok(token.type === tt.bracketExpression, 'expected `bracketExpression` token')
  return u(token.type, { children: [], position: undefined })
}

/**
 * Create a character class.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {CharacterClass}
 *  The new node
 */
function characterClass(this: void, token: Token): CharacterClass {
  ok(token.type === tt.characterClass, 'expected `characterClass` token')
  return u(token.type, { position: undefined, value: chars.empty })
}

/**
 * Create a character escape.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {CharacterEscape}
 *  The new node
 */
function characterEscape(this: void, token: Token): CharacterEscape {
  ok(token.type === tt.characterEscape, 'expected `characterEscape` token')
  return u(token.type, { position: undefined, value: chars.empty })
}

/**
 * Create a collating symbol.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {CollatingSymbol}
 *  The new node
 */
function collatingSymbol(this: void, token: Token): CollatingSymbol {
  ok(token.type === tt.collatingSymbol, 'expected `collatingSymbol` token')
  return u(token.type, { position: undefined, value: chars.empty })
}

/**
 * Create a control character.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {ControlCharacter}
 *  The new node
 */
function controlCharacter(this: void, token: Token): ControlCharacter {
  ok(token.type === tt.controlCharacter, 'expected `controlCharacter` token')
  return u(token.type, { position: undefined, value: chars.empty })
}

/**
 * Create a digit.
 *
 * @internal
 *
 * @this {void}
 *
 * @return {Digit}
 *  The new node
 */
function digit(this: void): Digit {
  return u(nt.digit, { position: undefined, value: -1 })
}

/**
 * Create an equivalence class.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {EquivalenceClass}
 *  The new node
 */
function equivalenceClass(this: void, token: Token): EquivalenceClass {
  ok(token.type === tt.equivalenceClass, 'expected `equivalenceClass` token')
  return u(token.type, { position: undefined, value: chars.empty })
}

/**
 * Create a globstar.
 *
 * @internal
 *
 * @this {void}
 *
 * @return {Globstar}
 *  The new node
 */
function globstar(this: void): Globstar {
  return u(nt.globstar, { position: undefined })
}

/**
 * Create an hexadecimal escape sequence.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {HexEscape}
 *  The new node
 */
function hexEscape(this: void, token: Token): HexEscape {
  ok(token.type === tt.hexEscape, 'expected `hexEscape` token')

  /**
   * The new node.
   *
   * @const {HexEscape} node
   */
  const node: HexEscape = u(token.type, { position: undefined, value: null })

  // signal malformed escape sequence.
  if (token.malformed) node.malformed = token.malformed

  return node
}

/**
 * Create a letter.
 *
 * @internal
 *
 * @this {void}
 *
 * @return {Letter}
 *  The new node
 */
function letter(this: void): Letter {
  return u(nt.letter, { position: undefined, value: chars.empty })
}

/**
 * Create a line ending.
 *
 * @see {@linkcode Break}
 *
 * @this {void}
 *
 * @return {Break}
 *  The new node
 */
function lineEnding(this: void): Break {
  return u(nt.break, { position: undefined })
}

/**
 * Create a bracket or pattern negation.
 *
 * @internal
 *
 * @this {void}
 *
 * @return {Negation}
 *  The new node
 */
function negation(this: void): Negation {
  return u(nt.negation, {
    position: undefined,
    value: chars.empty as SerializedNegationMarker
  })
}

/**
 * Create a nul escape sequence.
 *
 * @internal
 *
 * @this {void}
 *
 * @return {NulEscape}
 *  The new node
 */
function nulEscape(this: void, token: Token): NulEscape {
  ok(token.type === tt.nulEscape, 'expected `nulEscape` token')
  return u(token.type, { position: undefined, value: 0 as const })
}

/**
 * Create a punctuation mark.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {PunctuationMark}
 *  The new node
 */
function punctuationMark(this: void, token: Token): PunctuationMark {
  ok(token.type === tt.punctuationMark, 'expected `punctuationMark` token')
  return u(token.type, { position: undefined, value: chars.empty })
}

/**
 * Create a range end point.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {RangeEnd}
 *  The new node
 */
function rangeEnd(this: void, token: Token): RangeEnd {
  ok(token.type === tt.rangeEnd, 'expected `rangeEnd` token')

  return u(token.type, {
    children: [] as unknown as RangeEnd['children'],
    position: undefined
  })
}

/**
 * Create a range expression.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {RangeExpression}
 *  The new node
 */
function rangeExpression(this: void, token: Token): RangeExpression {
  ok(token.type === tt.rangeExpression, 'expected `rangeExpression` token')

  return u(token.type, {
    children: [] as unknown as RangeExpression['children'],
    position: undefined
  })
}

/**
 * Create a range start point.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {RangeStart}
 *  The new node
 */
function rangeStart(this: void, token: Token): RangeStart {
  ok(token.type === tt.rangeStart, 'expected `rangeStart` token')

  return u(token.type, {
    children: [] as unknown as RangeStart['children'],
    position: undefined
  })
}

/**
 * Create a pattern segment.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {Segment}
 *  The new node
 */
function segment(this: void, token: Token): Segment {
  ok(token.type === tt.segment, 'expected `segment` token')
  return u(token.type, { children: [], position: undefined })
}

/**
 * Create plaintext.
 *
 * @internal
 *
 * @this {void}
 *
 * @return {Text}
 *  The new node
 */
function text(this: void): Text {
  return u(nt.text, { position: undefined, value: chars.empty })
}

/**
 * Create a unicode escape sequence.
 *
 * @see {@linkcode Token}
 * @see {@linkcode UnicodeEscape}
 *
 * @this {void}
 *
 * @param {Token} token
 *  The corresponding token
 * @return {UnicodeEscape}
 *  The new node
 */
function unicodeEscape(this: void, token: Token): UnicodeEscape {
  ok(token.type === tt.unicodeEscape, 'expected `unicodeEscape` token')

  /**
   * The new node.
   *
   * @const {UnicodeEscape} node
   */
  const node: UnicodeEscape = u(token.type, {
    position: undefined,
    value: null
  })

  // signal malformed escape sequence.
  if (token.malformed) node.malformed = token.malformed

  return node
}

/**
 * Create whitespace.
 *
 * @see {@linkcode Whitespace}
 *
 * @this {void}
 *
 * @return {Whitespace}
 *  The new node
 */
function whitespace(this: void): Whitespace {
  return u(nt.whitespace, { position: undefined, value: chars.empty })
}

/**
 * Create a wildcard.
 *
 * @internal
 *
 * @this {void}
 *
 * @return {Wildcard}
 *  The new node
 */
function wildcard(this: void): Wildcard {
  return u(nt.wildcard, {
    position: undefined,
    value: chars.empty as SerializedWildcard
  })
}
