/**
 * @file Unit Tests - asciiDigit
 * @module mark-util-character/lib/tests/unit/asciiDigit
 */

import digits from '#fixtures/digits'
import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../ascii-digit.mts'

describe('unit:lib/asciiDigit', () => {
  it('should return `false` without ascii digit', () => {
    expect(testSubject(codes.lowercaseA)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ...digits
  ])('should return `true` given ascii digit (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })
})
