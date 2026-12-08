/**
 * @file Content - raw
 * @module examples/splat/ast/content/raw
 */

import type {
  Break,
  CharacterEscape,
  ControlCharacter,
  Digit,
  HexEscape,
  Letter,
  NulEscape,
  PunctuationMark,
  Text,
  UnicodeEscape,
  Whitespace
} from '@flex-development/splat/ast'

/**
 * Union of registered nodes that can occur where raw content is expected.
 *
 * To register custom nodes, augment {@linkcode RawContentMap}.\
 * They will be added to this union automatically.
 */
type RawContent = RawContentMap[keyof RawContentMap]

/**
 * Registry of nodes that can occur where {@linkcode RawContent} is expected.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/splat/ast' {
 *    interface RawContentMap {
 *      custom: CustomNode
 *    }
 *  }
 */
interface RawContentMap {
  break: Break
  characterEscape: CharacterEscape
  controlCharacter: ControlCharacter
  digit: Digit
  hexEscape: HexEscape
  letter: Letter
  nulEscape: NulEscape
  punctuationMark: PunctuationMark
  text: Text
  unicodeEscape: UnicodeEscape
  whitespace: Whitespace
}

export type { RawContent, RawContentMap }
