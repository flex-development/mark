/**
 * @file Unit Tests - unicodeLetter
 * @module mark-util-character/lib/tests/unit/unicodeLetter
 */

import lower from '#fixtures/lower'
import upper from '#fixtures/upper'
import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../unicode-letter.mts'

describe('unit:lib/unicodeLetter', () => {
  it('should return `false` without unicode letter', () => {
    expect(testSubject(codes.digit3)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ...lower
  ])('should return `true` given ascii lower alpha (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ...upper
  ])('should return `true` given ascii upper alpha (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['acuteLowercaseA'],
    ['acuteLowercaseE'],
    ['acuteLowercaseI'],
    ['acuteLowercaseO'],
    ['acuteLowercaseU']
  ])('should return `true` given code in category `Ll` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['modifierApostrophe'],
    ['modifierDoubleApostrophe'],
    ['modifierDoublePrime'],
    ['modifierPrime'],
    ['subscriptLowercaseN'],
    ['superscriptLowercaseN']
  ])('should return `true` given code in category `Lm` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['feminineOrdinalIndicator'],
    ['hangulFiller'],
    ['masculineOrdinalIndicator']
  ])('should return `true` given code in category `Lo` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<Parameters<typeof testSubject>>([
    [456], // \u01C8
    [498] // \u01F2
  ])('should return `true` given code in category `Lt` (%j)', code => {
    expect(testSubject(code)).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['acuteUppercaseA'],
    ['acuteUppercaseE'],
    ['acuteUppercaseI'],
    ['acuteUppercaseO'],
    ['acuteUppercaseU']
  ])('should return `true` given code in category `Lu` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })
})
