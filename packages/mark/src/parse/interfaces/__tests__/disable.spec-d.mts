/**
 * @file Type Tests - Disable
 * @module mark/parse/interfaces/tests/unit-d/Disable
 */

import type { Nilable } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../disable.mts'

describe('unit-d:parse/interfaces/Disable', () => {
  it('should match [null?: string[] | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('null')
      .toEqualTypeOf<Nilable<string[]>>()
  })
})
