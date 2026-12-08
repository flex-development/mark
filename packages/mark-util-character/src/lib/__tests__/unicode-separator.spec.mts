/**
 * @file Unit Tests - unicodeSeparator
 * @module mark-util-character/lib/tests/unit/unicodeSeparator
 */

import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../unicode-separator.mts'

describe('unit:lib/unicodeSeparator', () => {
  it('should return `false` without unicode separator', () => {
    expect(testSubject(codes.byteOrderMark)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ['ls']
  ])('should return `true` given code in category `Zl` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['ps']
  ])('should return `true` given code in category `Zp` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['emquad'],
    ['enquad'],
    ['figureSpace'],
    ['fourPerEmSpace'],
    ['hairSpace'],
    ['ideographicSpace'],
    ['nbsp'],
    ['oghamSpaceMark'],
    ['punctuationSpace'],
    ['sixPerEmSpace'],
    ['space'],
    ['thinSpace'],
    ['threePerEmSpace']
  ])('should return `true` given code in category `Zs` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })
})
