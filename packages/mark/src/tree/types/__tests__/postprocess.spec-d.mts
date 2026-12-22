/**
 * @file Type Tests - Postprocess
 * @module mark/tree/types/tests/unit-d/Postprocess
 */

import type { Event } from '@flex-development/mark/parse'
import type { Context, Tree } from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../postprocess.mts'

describe('unit-d:tree/types/Postprocess', () => {
  it('should match [this: Context]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<Context>()
  })

  describe('parameters', () => {
    it('should be callable with [Tree, Event[]]', () => {
      expectTypeOf<TestSubject>().parameters.toEqualTypeOf<[Tree, Event[]]>()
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
