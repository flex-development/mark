/**
 * @file Unit Tests - chars
 * @module mark-util-symbol/tests/unit/chars
 */

import { describe, expect, it } from 'vitest'
import testSubject from '../chars.mts'
import codes from '../codes.mts'

describe('unit:chars', () => {
  it('should be character dictionary', () => {
    expect(testSubject).to.have.keys(Object.keys(codes))
    expect(testSubject).toMatchSnapshot()
  })
})
