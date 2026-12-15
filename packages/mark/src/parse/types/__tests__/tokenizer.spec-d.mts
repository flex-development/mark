/**
 * @file Type Tests - Tokenizer
 * @module mark/parse/types/tests/unit-d/Tokenizer
 */

import type { Context, Effectors, State } from '@flex-development/mark/parse'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../tokenizer.mts'

describe('unit-d:parse/types/Tokenizer', () => {
  it('should match [this: Context]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<Context>()
  })

  describe('parameters', () => {
    it('should be callable with [Effectors, State, State]', () => {
      expectTypeOf<TestSubject>()
        .parameters
        .toEqualTypeOf<[Effectors, State, State]>()
    })
  })

  describe('returns', () => {
    it('should return State', () => {
      expectTypeOf<TestSubject>().returns.toEqualTypeOf<State>()
    })
  })
})
