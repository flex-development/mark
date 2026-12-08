/**
 * @file Unit Tests - asciiUpperAlpha
 * @module mark-util-character/lib/tests/unit/asciiUpperAlpha
 */

import upper from '#fixtures/upper'
import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../ascii-alpha-upper.mts'

describe('unit:lib/asciiUpperAlpha', () => {
  it('should return `false` without ascii upper alpha', () => {
    expect(testSubject(codes.lowercaseA)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ...upper
  ])('should return `true` given ascii upper alpha (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })
})
