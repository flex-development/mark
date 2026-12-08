/**
 * @file Unit Tests - unicodeLineEnding
 * @module mark-util-character/lib/tests/unit/unicodeLineEnding
 */

import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../unicode-line-ending.mts'

describe('unit:lib/unicodeLineEnding', () => {
  it('should return `false` without unicode line ending', () => {
    expect(testSubject(codes.space)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ['cr'],
    ['ff'],
    ['lf'],
    ['ls'],
    ['nel'],
    ['ps'],
    ['vt']
  ])('should return `true` given unicode line ending (codes.%s)', key => {
    expect(testSubject(codes[key])).to.be.true
  })
})
