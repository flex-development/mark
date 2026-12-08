/**
 * @file nt
 * @module examples/splat/symbol/nt
 */

import type { SplatNode } from '@flex-development/splat/ast'
import type { Type } from '@flex-development/unist-util-types'

/**
 * The node type dictionary.
 *
 * @enum {Type<SplatNode>}
 */
const nt = {
  bracketExpression: 'bracketExpression',
  break: 'break',
  characterClass: 'characterClass',
  characterEscape: 'characterEscape',
  collatingSymbol: 'collatingSymbol',
  digit: 'digit',
  equivalenceClass: 'equivalenceClass',
  globstar: 'globstar',
  hexEscape: 'hexEscape',
  letter: 'letter',
  negation: 'negation',
  nulEscape: 'nulEscape',
  punctuationMark: 'punctuationMark',
  rangeEnd: 'rangeEnd',
  rangeExpression: 'rangeExpression',
  rangeStart: 'rangeStart',
  root: 'root',
  segment: 'segment',
  separator: 'separator',
  text: 'text',
  unicodeEscape: 'unicodeEscape',
  whitespace: 'whitespace',
  wildcard: 'wildcard'
} as const

export default nt
