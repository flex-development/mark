/**
 * @file Unit Tests - unicodeWhitespace
 * @module mark-util-character/lib/tests/unit/unicodeWhitespace
 */

import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../unicode-whitespace.mts'

describe('unit:lib/unicodeWhitespace', () => {
  it.each<Parameters<typeof testSubject>>([
    [codes.digit3],
    [codes.uppercaseL],
    [codes.byteOrderMark],
    [codes.replacementCharacter]
  ])('should return `false` without unicode whitespace (%j)', code => {
    expect(testSubject(code)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ['emquad'],
    ['emsp'],
    ['enquad'],
    ['ensp'],
    ['figureSpace'],
    ['fourPerEmSpace'],
    ['hairSpace'],
    ['ideographicSpace'],
    ['mmsp'],
    ['nbsp'],
    ['nnbsp'],
    ['oghamSpaceMark'],
    ['punctuationSpace'],
    ['sixPerEmSpace'],
    ['space'],
    ['thinSpace'],
    ['threePerEmSpace']
  ])('should return `true` given code in category `Zs` (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['cr'],
    ['ff'],
    ['ht'],
    ['lf'],
    ['ls'],
    ['nel'],
    ['ps'],
    ['vt']
  ])('should return `true` given non-`Zs` whitespace code (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })
})
