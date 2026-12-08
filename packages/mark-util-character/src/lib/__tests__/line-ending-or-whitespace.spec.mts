/**
 * @file Unit Tests - lineEndingOrWhitespace
 * @module mark-util-character/lib/tests/unit/lineEndingOrWhitespace
 */

import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../line-ending-or-whitespace.mts'

describe('unit:lib/lineEndingOrWhitespace', () => {
  it('should return `false` if `code` is not eol or ws code', () => {
    expect(testSubject(codes.eos)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ['carriageReturn'],
    ['carriageReturnLineFeed'],
    ['cr'],
    ['lf'],
    ['lineFeed']
  ])('should return `true` if `code` is line ending code (`codes.%s`)', k => {
    expect(testSubject(codes[k])).to.be.true
  })

  it.each<[keyof typeof codes]>([
    ['horizontalTab'],
    ['ht'],
    ['space'],
    ['virtualSpace']
  ])('should return `true` if `code` is whitespace code (`codes.%s`)', k => {
    expect(testSubject(codes[k])).to.be.true
  })
})
