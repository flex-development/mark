/**
 * @file Type Tests - Initializer
 * @module mark/parse/types/tests/unit-d/Initializer
 */

import type { Context, Effectors, State } from '@flex-development/mark/parse'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../initializer.mts'

describe('unit-d:parse/types/Initializer', () => {
  it('should match [this: Context]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<Context>()
  })

  describe('parameters', () => {
    it('should be callable with [Effectors]', () => {
      expectTypeOf<TestSubject>().parameters.toEqualTypeOf<[Effectors]>()
    })
  })

  describe('returns', () => {
    it('should return State', () => {
      expectTypeOf<TestSubject>().returns.toEqualTypeOf<State>()
    })
  })
})
