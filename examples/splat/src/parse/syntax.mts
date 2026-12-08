/**
 * @file syntax
 * @module examples/splat/parse/syntax
 */

import {
  characterEscape,
  hexEscape,
  nulEscape,
  unicodeEscape
} from '@flex-development/mark-record-escapes'
import { codes } from '@flex-development/mark-util-symbol'
import type { NormalizedExtension } from '@flex-development/mark/parse'
import { constants } from '@flex-development/splat/symbol'
import controlCharacter from './constructs/literal/control-character.mts'
import digit from './constructs/literal/digit.mts'
import letter from './constructs/literal/letter.mts'
import lineEnding from './constructs/literal/line-ending.mts'
import punctuationMark from './constructs/literal/punctuation-mark.mts'
import whitespace from './constructs/literal/whitespace.mts'
import asterisk from './constructs/pattern/asterisk.mts'
import bracketExpression from './constructs/pattern/bracket-expression.mts'
import patternNegation from './constructs/pattern/pattern-negation.mts'
import questionMark from './constructs/pattern/question-mark.mts'
import segment from './constructs/pattern/segment.mts'
import bracketNegation from './constructs/set/bracket-negation.mts'
import characterClass from './constructs/set/character-class.mts'
import collatingSymbol from './constructs/set/collating-symbol.mts'
import equivalenceClass from './constructs/set/equivalence-class.mts'

/**
 * The `splat` syntax extension.
 *
 * @see {@linkcode NormalizedExtension}
 *
 * @const {NormalizedExtension} syntax
 */
const syntax: NormalizedExtension = {
  [constants.contentTypePattern]: {
    [codes.exclamationMark]: patternNegation,
    [codes.asterisk]: asterisk,
    [codes.slash]: segment,
    [codes.questionMark]: questionMark,
    [codes.leftSquareBracket]: bracketExpression,
    [codes.backslash]: [hexEscape, nulEscape, unicodeEscape, characterEscape]
  },
  [constants.contentTypeSet]: {
    [codes.exclamationMark]: bracketNegation,
    [codes.leftSquareBracket]: [
      characterClass,
      collatingSymbol,
      equivalenceClass
    ],
    [codes.caret]: bracketNegation
  },
  [constants.contentTypeLiteral]: {
    null: [
      hexEscape,
      nulEscape,
      unicodeEscape,
      characterEscape,
      digit,
      letter,
      lineEnding,
      whitespace,
      controlCharacter,
      punctuationMark
    ]
  }
}

export default syntax
