/**
 * @file Type Tests - Exiter
 * @module mark/parse/types/tests/unit-d/Exiter
 */

import type { Context, Effectors } from '@flex-development/mark/parse'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../exiter.mts'

describe('unit-d:parse/types/Exiter', () => {
  it('should match [this: Context]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<Context>()
  })

  describe('parameters', () => {
    it('should be callable with [Effectors]', () => {
      expectTypeOf<TestSubject>().parameters.toEqualTypeOf<[Effectors]>()
    })
  })

  describe('returns', () => {
    it('should return undefined', () => {
      expectTypeOf<TestSubject>().returns.toEqualTypeOf<undefined>()
    })
  })
})
