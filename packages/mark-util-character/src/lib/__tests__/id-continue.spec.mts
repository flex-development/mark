/**
 * @file Unit Tests - idContinue
 * @module mark-util-character/lib/tests/unit/idContinue
 */

import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../id-continue.mts'

describe('unit:lib/idContinue', () => {
  it('should return `false` if `code` cannot continue identifier', () => {
    expect(testSubject(codes.questionMark)).to.be.false
  })

  it.each<[keyof typeof codes]>([
    ['dollarSign'],
    ['lowercaseA'],
    ['underscore'],
    ['uppercaseA']
  ])('should return `true` if `code` can continue identifier (codes.%s)', k => {
    expect(testSubject(codes[k])).to.be.true
  })
})
