/**
 * @file Unit Tests - asciiPunctuation
 * @module mark-util-character/lib/tests/unit/asciiPunctuation
 */

import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../ascii-punctuation.mts'

describe('unit:lib/asciiPunctuation', () => {
  it('should return `false` without ascii punctuation', () => {
    expect(testSubject(codes.byteOrderMark)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ['ampersand'],
    ['apostrophe'],
    ['asterisk'],
    ['comma'],
    ['dollarSign'],
    ['dot'],
    ['exclamationMark'],
    ['hyphenMinus'],
    ['leftParenthesis'],
    ['numberSign'],
    ['percentSign'],
    ['plusSign'],
    ['quotationMark'],
    ['rightParenthesis'],
    ['slash']
  ])('should return `true` given code ranged [U+0021,U+002F] (codes.%s)', k => {
    expect(testSubject(codes[k])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['at'],
    ['colon'],
    ['equals'],
    ['greaterThan'],
    ['lessThan'],
    ['questionMark'],
    ['semicolon']
  ])('should return `true` given code ranged [U+003A,U+0040] (codes.%s)', k => {
    expect(testSubject(codes[k])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['backslash'],
    ['caret'],
    ['graveAccent'],
    ['leftSquareBracket'],
    ['rightSquareBracket'],
    ['underscore']
  ])('should return `true` given code ranged [U+005B,U+0060] (codes.%s)', k => {
    expect(testSubject(codes[k])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['leftCurlyBracket'],
    ['rightCurlyBracket'],
    ['tilde'],
    ['verticalLine']
  ])('should return `true` given code ranged [U+007B,U+007E] (codes.%s)', k => {
    expect(testSubject(codes[k])).to.be.true
  })
})
