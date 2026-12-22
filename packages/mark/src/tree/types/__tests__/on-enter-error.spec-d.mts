/**
 * @file Type Tests - OnEnterError
 * @module mark/tree/types/tests/unit-d/OnEnterError
 */

import type { Token } from '@flex-development/mark/parse'
import type { Context } from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../on-enter-error.mts'

describe('unit-d:tree/types/OnEnterError', () => {
  it('should match [this: Context]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<Context>()
  })

  describe('parameters', () => {
    it('should be callable with [Token<L> | undefined, Token<R>]', () => {
      expectTypeOf<TestSubject>()
        .parameters
        .toEqualTypeOf<[Token | undefined, Token]>()
    })
  })

  describe('returns', () => {
    it('should return undefined', () => {
      expectTypeOf<TestSubject>().returns.toEqualTypeOf<undefined>()
    })
  })
})
