/**
 * @file Type Tests - SerializeOptions
 * @module mark/parse/interfaces/tests/unit-d/SerializeOptions
 */

import type { CodeCheck } from '@flex-development/mark/parse'
import type { Nilable } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../serialize-options.mts'

describe('unit-d:parse/interfaces/SerializeOptions', () => {
  it('should match [break?: CodeCheck | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('break')
      .toEqualTypeOf<Nilable<CodeCheck>>()
  })

  it('should match [breaks?: boolean | string | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('breaks')
      .toEqualTypeOf<Nilable<boolean | string>>()
  })

  it('should match [expandTabs?: boolean | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('expandTabs')
      .toEqualTypeOf<Nilable<boolean>>()
  })
})
