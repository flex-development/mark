/**
 * @file Unit Tests - unicodeSymbol
 * @module mark-util-character/lib/tests/unit/unicodeSymbol
 */

import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../unicode-symbol.mts'

describe('unit:lib/unicodeSymbol', () => {
  it('should return `false` without unicode symbol (%j)', () => {
    expect(testSubject(codes.byteOrderMark)).to.be.false
  })

  it('should return `true` given `codes.replacementCharacter`', () => {
    expect(testSubject(codes.replacementCharacter)).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['bitcoinSign'],
    ['centSign'],
    ['currencySign'],
    ['dollarSign'],
    ['fullCentSign'],
    ['fullDollarSign'],
    ['fullPoundSign'],
    ['poundSign'],
    ['smallDollarSign']
  ])('should return `true` given code in category `Sc` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['acuteAccent'],
    ['doubleAcuteAccent'],
    ['graveAccent']
  ])('should return `true` given code in category `Sk` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['divisionSign'],
    ['equals'],
    ['greaterThan'],
    ['infinity'],
    ['lessThan'],
    ['minusSign'],
    ['multiplicationSign'],
    ['plusSign'],
    ['subscriptEquals'],
    ['subscriptMinus'],
    ['subscriptPlusSign'],
    ['superscriptEquals'],
    ['superscriptMinus'],
    ['superscriptPlusSign']
  ])('should return `true` given code in category `Sm` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['symbolBackspace'],
    ['symbolCancel'],
    ['symbolCarriageReturn'],
    ['symbolDelete'],
    ['symbolEndOfText'],
    ['symbolEscape'],
    ['symbolFormFeed'],
    ['symbolHorizontalTab'],
    ['symbolLineFeed'],
    ['symbolNewline'],
    ['symbolNull'],
    ['symbolSpace'],
    ['symbolVerticalTab']
  ])('should return `true` given code in category `So` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })
})
