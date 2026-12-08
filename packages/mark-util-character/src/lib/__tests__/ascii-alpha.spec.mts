/**
 * @file Unit Tests - asciiAlpha
 * @module mark-util-character/lib/tests/unit/asciiAlpha
 */

import lower from '#fixtures/lower'
import upper from '#fixtures/upper'
import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../ascii-alpha.mts'

describe('unit:lib/asciiAlpha', () => {
  it('should return `false` without ascii alpha', () => {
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
})
