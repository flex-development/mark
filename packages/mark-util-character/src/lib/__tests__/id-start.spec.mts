/**
 * @file Unit Tests - idStart
 * @module mark-util-character/lib/tests/unit/idStart
 */

import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../id-start.mts'

describe('unit:lib/idStart', () => {
  it('should return `false` if `code` cannot start identifier', () => {
    expect(testSubject(codes.numberSign)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ['dollarSign'],
    ['uppercaseH'],
    ['underscore'],
    ['lowercaseH']
  ])('should return `true` if `code` can start identifier (codes.%s)', k => {
    expect(testSubject(codes[k])).to.be.true
  })
})
