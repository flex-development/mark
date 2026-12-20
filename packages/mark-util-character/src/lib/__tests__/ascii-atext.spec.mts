/**
 * @file Unit Tests - asciiAtext
 * @module mark-util-character/lib/tests/unit/asciiAtext
 */

import digits from '#fixtures/digits'
import lower from '#fixtures/lower'
import upper from '#fixtures/upper'
import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../ascii-atext.mts'

describe('unit:lib/asciiAtext', () => {
  it.each<[keyof typeof codes]>([
    ['dot'],
    ['lf']
  ])('should return `false` without ascii atext (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.false
  })

  it('should return `true` given `codes.exclamationMark`', () => {
    expect(testSubject(codes.exclamationMark)).to.be.true
  })

  it('should return `true` given `codes.asterisk`', () => {
    expect(testSubject(codes.asterisk)).to.be.true
  })

  it('should return `true` given `codes.plusSign`', () => {
    expect(testSubject(codes.plusSign)).to.be.true
  })

  it('should return `true` given `codes.hyphenMinus`', () => {
    expect(testSubject(codes.hyphenMinus)).to.be.true
  })

  it('should return `true` given `codes.slash`', () => {
    expect(testSubject(codes.slash)).to.be.true
  })

  it('should return `true` given `codes.equals`', () => {
    expect(testSubject(codes.equals)).to.be.true
  })

  it('should return `true` given `codes.questionMark`', () => {
    expect(testSubject(codes.questionMark)).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ...digits,
    ...upper,
    ...lower
  ])('should return `true` given ascii alphanumeric (codes.%s)', k => {
    expect(testSubject(codes[k])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['ampersand'],
    ['apostrophe'],
    ['dollarSign'],
    ['numberSign'],
    ['percentSign']
  ])('should return `true` given code ranged [U+0023,U+0027] (codes.%s)', k => {
    expect(testSubject(codes[k])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['caret'],
    ['graveAccent'],
    ['underscore']
  ])('should return `true` given code ranged [U+005E,U+0060] (codes.%s)', k => {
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
