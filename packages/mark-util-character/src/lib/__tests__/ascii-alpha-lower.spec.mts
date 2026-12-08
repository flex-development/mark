/**
 * @file Unit Tests - asciiLowerAlpha
 * @module mark-util-character/lib/tests/unit/asciiLowerAlpha
 */

import lower from '#fixtures/lower'
import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../ascii-alpha-lower.mts'

describe('unit:lib/asciiLowerAlpha', () => {
  it('should return `false` without ascii lower alpha', () => {
    expect(testSubject(codes.uppercaseA)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ...lower
  ])('should return `true` given ascii lower alpha (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })
})
