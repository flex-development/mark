/**
 * @file Content - node
 * @module examples/splat/ast/content/node
 */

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
  Pattern,
  PunctuationMark,
  RangeEnd,
  RangeExpression,
  RangeStart,
  Root,
  Segment,
  Text,
  UnicodeEscape,
  Whitespace,
  Wildcard
} from '@flex-development/splat/ast'

/**
 * Union of registered splat nodes.
 *
 * To register custom splat nodes, augment {@linkcode NodeMap}.\
 * They will be added to this union automatically.
 */
type SplatNode = NodeMap[keyof NodeMap]

/**
 * Registry of splat nodes.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/splat/ast' {
 *    interface NodeMap {
 *      customNode: CustomNode
 *    }
 *  }
 */
interface NodeMap {
  bracketExpression: BracketExpression
  break: Break
  characterClass: CharacterClass
  characterEscape: CharacterEscape
  collatingSymbol: CollatingSymbol
  controlCharacter: ControlCharacter
  digit: Digit
  equivalenceClass: EquivalenceClass
  globstar: Globstar
  hexEscape: HexEscape
  letter: Letter
  negation: Negation
  nulEscape: NulEscape
  pattern: Pattern
  punctuationMark: PunctuationMark
  rangeEnd: RangeEnd
  rangeExpression: RangeExpression
  rangeStart: RangeStart
  root: Root
  segment: Segment
  text: Text
  unicodeEscape: UnicodeEscape
  whitespace: Whitespace
  wildcard: Wildcard
}

export type { NodeMap, SplatNode }
