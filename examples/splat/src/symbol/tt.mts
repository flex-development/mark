/**
 * @file tt
 * @module examples/splat/symbol/tt
 */

import type { TokenType } from '@flex-development/mark/parse'

/**
 * The token type dictionary.
 *
 * @enum {TokenType}
 */
const tt = {
  asterisk: 'asterisk',
  bracketExpression: 'bracketExpression',
  bracketNegation: 'bracketNegation',
  characterClass: 'characterClass',
  characterClassValue: 'characterClassValue',
  characterEscape: 'characterEscape',
  characterEscapeValue: 'characterEscapeValue',
  chunkLiteral: 'chunkLiteral',
  chunkPattern: 'chunkPattern',
  chunkSet: 'chunkSet',
  collatingSymbol: 'collatingSymbol',
  collatingSymbolValue: 'collatingSymbolValue',
  controlCharacter: 'controlCharacter',
  data: 'data',
  digit: 'digit',
  eoc: 'eoc',
  equivalenceClass: 'equivalenceClass',
  equivalenceClassValue: 'equivalenceClassValue',
  escapeMarker: 'escapeMarker',
  hexEscape: 'hexEscape',
  hexEscapeValue: 'hexEscapeValue',
  letter: 'letter',
  lineEnding: 'lineEnding',
  nulEscape: 'nulEscape',
  nulEscapeValue: 'nulEscapeValue',
  patternNegation: 'patternNegation',
  punctuationMark: 'punctuationMark',
  questionMark: 'questionMark',
  rangeEnd: 'rangeEnd',
  rangeExpression: 'rangeExpression',
  rangeStart: 'rangeStart',
  segment: 'segment',
  separator: 'separator',
  unicodeEscape: 'unicodeEscape',
  unicodeEscapeValue: 'unicodeEscapeValue',
  whitespace: 'whitespace'
} as const

export default tt
