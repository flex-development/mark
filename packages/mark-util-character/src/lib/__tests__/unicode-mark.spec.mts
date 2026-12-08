/**
 * @file Unit Tests - unicodeMark
 * @module mark-util-character/lib/tests/unit/unicodeMark
 */

import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../unicode-mark.mts'

describe('unit:lib/unicodeMark', () => {
  it('should return `false` without unicode mark', () => {
    expect(testSubject(codes.modifierPrime)).to.be.false
  })

  it.each<Parameters<typeof testSubject>>([
    [119141] // U+1D165, MUSICAL SYMBOL COMBINING STEM
  ])('should return `true` given code in category `Mc` (%j)', code => {
    expect(testSubject(code)).to.be.true
  })

  it.each<Parameters<typeof testSubject>>([
    [8416] // U+20E0, COMBINING ENCLOSING CIRCLE BACKSLASH
  ])('should return `true` given code in category `Me` (%j)', code => {
    expect(testSubject(code)).to.be.true
  })

  it.each<Parameters<typeof testSubject>>([
    [823] // U+0337, COMBINING SHORT SOLIDUS OVERLAY
  ])('should return `true` given code in category `Mn` (%j)', code => {
    expect(testSubject(code)).to.be.true
  })
})
