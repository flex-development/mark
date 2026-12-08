/**
 * @file Unit Tests - asciiHexDigit
 * @module mark-util-character/lib/tests/unit/asciiHexDigit
 */

import digits from '#fixtures/digits'
import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../ascii-hex-digit.mts'

describe('unit:lib/asciiHexDigit', () => {
  it('should return `false` without ascii hex digit', () => {
    expect(testSubject(codes.lowercaseH)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ...digits
  ])('should return `true` given ascii digit (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['uppercaseA'],
    ['uppercaseB'],
    ['uppercaseC'],
    ['uppercaseD'],
    ['uppercaseE'],
    ['uppercaseF']
  ])('should return `true` given ascii alpha [A,F] (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['lowercaseA'],
    ['lowercaseB'],
    ['lowercaseC'],
    ['lowercaseD'],
    ['lowercaseE'],
    ['lowercaseF']
  ])('should return `true` given ascii alpha [a,f] (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })
})
