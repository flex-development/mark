/**
 * @file Type Tests - HorizontalTab
 * @module mark-util-character/types/tests/unit-d/HorizontalTab
 */

import type { codes } from '@flex-development/mark-util-symbol'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../horizontal-tab.mts'

describe('unit-d:types/HorizontalTab', () => {
  it('should extract typeof codes.horizontalTab', () => {
    expectTypeOf<TestSubject>()
      .extract<typeof codes.horizontalTab>()
      .not.toBeNever()
  })

  it('should extract typeof codes.ht', () => {
    expectTypeOf<TestSubject>().extract<typeof codes.ht>().not.toBeNever()
  })
})
