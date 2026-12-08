/**
 * @file Unit Tests - unicodePunctuation
 * @module mark-util-character/lib/tests/unit/unicodePunctuation
 */

import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../unicode-punctuation.mts'

describe('unit:lib/unicodePunctuation', () => {
  it('should return `false` without unicode punctuation', () => {
    expect(testSubject(codes.digit1)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ['ampersand'],
    ['apostrophe'],
    ['asterisk'],
    ['at'],
    ['backslash'],
    ['colon'],
    ['comma'],
    ['dot'],
    ['exclamationMark'],
    ['hyphenMinus'],
    ['leftCurlyBracket'],
    ['leftParenthesis'],
    ['leftSquareBracket'],
    ['numberSign'],
    ['percentSign'],
    ['questionMark'],
    ['quotationMark'],
    ['rightCurlyBracket'],
    ['rightParenthesis'],
    ['rightSquareBracket'],
    ['semicolon'],
    ['slash'],
    ['underscore']
  ])('should return `true` given ascii punctuation (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['characterTie'],
    ['hyphen'],
    ['invertedUndertie'],
    ['undertie']
  ])('should return `true` given code in category `Pc` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['emdash'],
    ['endash']
  ])('should return `true` given code in category `Pd` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['subscriptRightParenthesis'],
    ['superscriptRightParenthesis']
  ])('should return `true` given code in category `Pe` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<Parameters<typeof testSubject>>([
    [0x301e], // DOUBLE PRIME QUOTATION MARK
    [0x301f] // LOW DOUBLE PRIME QUOTATION MARK
  ])('should return `true` given code in category `Pf` (%j)', code => {
    expect(testSubject(code)).to.be.true
  })

  it.each<Parameters<typeof testSubject>>([
    [0x00bb], // RIGHT-POINTING DOUBLE ANGLE QUOTATION MARK
    [0x2019], // RIGHT SINGLE QUOTATION MARK
    [0x201d] // RIGHT DOUBLE QUOTATION MARK
  ])('should return `true` given code in category `Pi` (%j)', code => {
    expect(testSubject(code)).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['middleDot'],
    ['pilcrowSign'],
    ['sectionSign']
  ])('should return `true` given code in category `Po` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['subscriptLeftParenthesis'],
    ['superscriptLeftParenthesis']
  ])('should return `true` given code in category `Ps` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })
})
