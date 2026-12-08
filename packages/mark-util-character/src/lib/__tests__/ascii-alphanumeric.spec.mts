/**
 * @file Unit Tests - asciiAlphanumeric
 * @module mark-util-character/lib/tests/unit/asciiAlphanumeric
 */

import digits from '#fixtures/digits'
import lower from '#fixtures/lower'
import upper from '#fixtures/upper'
import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../ascii-alphanumeric.mts'

describe('unit:lib/asciiAlphanumeric', () => {
  it('should return `false` without ascii alphanumeric', () => {
    expect(testSubject(codes.space)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ...digits
  ])('should return `true` given ascii digit (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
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
})
