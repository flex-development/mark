/**
 * @file Type Tests - Preprocess
 * @module mark/tree/types/tests/unit-d/Preprocess
 */

import type { Event } from '@flex-development/mark/parse'
import type { Context, Tree } from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../preprocess.mts'

describe('unit-d:tree/types/Preprocess', () => {
  it('should match [this: Context]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<Context>()
  })

  describe('parameters', () => {
    it('should be callable with [Event[], Tree]', () => {
      expectTypeOf<TestSubject>().parameters.toEqualTypeOf<[Event[], Tree]>()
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
