/**
 * @file Type Tests - Handle
 * @module mark/tree/types/tests/unit-d/Handle
 */

import type { Token } from '@flex-development/mark/parse'
import type { Context } from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../handle.mts'

describe('unit-d:tree/types/Handle', () => {
  it('should match [this: Context]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<Context>()
  })

  describe('parameters', () => {
    it('should be callable with [Token<T>]', () => {
      expectTypeOf<TestSubject>().parameters.toEqualTypeOf<[Token]>()
    })
  })

  describe('returns', () => {
    it('should return null | undefined | void', () => {
      expectTypeOf<TestSubject>()
        .returns
        .toEqualTypeOf<null | undefined | void>()
    })
  })
})
