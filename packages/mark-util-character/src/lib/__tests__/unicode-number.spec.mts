/**
 * @file Unit Tests - unicodeNumber
 * @module mark-util-character/lib/tests/unit/unicodeNumber
 */

import digits from '#fixtures/digits'
import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../unicode-number.mts'

describe('unit:lib/unicodeNumber', () => {
  it('should return `false` without unicode number', () => {
    expect(testSubject(codes.diaeresisLowercaseU)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ...digits
  ])('should return `true` given ascii digit (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['monospaceDigit0'],
    ['monospaceDigit1'],
    ['monospaceDigit2'],
    ['monospaceDigit3'],
    ['monospaceDigit4'],
    ['monospaceDigit5'],
    ['monospaceDigit6'],
    ['monospaceDigit7'],
    ['monospaceDigit8'],
    ['monospaceDigit9']
  ])('should return `true` given code in category `Nd` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['ideographicZero']
  ])('should return `true` given code in category `Nl` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['subscriptDigit0'],
    ['subscriptDigit1'],
    ['subscriptDigit2'],
    ['subscriptDigit3'],
    ['subscriptDigit4'],
    ['subscriptDigit5'],
    ['subscriptDigit6'],
    ['subscriptDigit7'],
    ['subscriptDigit8'],
    ['subscriptDigit9'],
    ['superscriptDigit0'],
    ['superscriptDigit1'],
    ['superscriptDigit2'],
    ['superscriptDigit3'],
    ['superscriptDigit4'],
    ['superscriptDigit5'],
    ['superscriptDigit6'],
    ['superscriptDigit7'],
    ['superscriptDigit8'],
    ['superscriptDigit9']
  ])('should return `true` given code in category `No` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })
})
