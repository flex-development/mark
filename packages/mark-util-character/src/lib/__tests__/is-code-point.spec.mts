/**
 * @file Unit Tests - isCodePoint
 * @module mark-util-character/lib/tests/unit/isCodePoint
 */

import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../is-code-point.mts'

describe('unit:lib/isCodePoint', () => {
  it.each<Parameters<typeof testSubject>>([
    [codes.virtualSpace],
    [codes.maxCodePoint + 1]
  ])('should return `false` if `value` is invalid code point (%j)', value => {
    expect(testSubject(value)).to.be.false
  })

  it.each<Parameters<typeof testSubject>>([
    [[]],
    [3.13],
    [codes.eos]
  ])('should return `false` if `value` is not an integer (%j)', value => {
    expect(testSubject(value)).to.be.false
  })

  it.each<Parameters<typeof testSubject>>([
    [codes.nul],
    [codes.digit3],
    [codes.maxCodePoint]
  ])('should return `true` if `value` is a valid code point (%j)', value => {
    expect(testSubject(value)).to.be.true
  })
})
