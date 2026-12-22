/**
 * @file Type Tests - CreateNode
 * @module mark/tree/types/tests/unit-d/CreateNode
 */

import type { Token } from '@flex-development/mark/parse'
import type { Node } from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../create-node.mts'

describe('unit-d:tree/types/CreateNode', () => {
  it('should match [this: void]', () => {
    expectTypeOf<TestSubject>().thisParameter.toEqualTypeOf<void>()
  })

  describe('parameters', () => {
    it('should be callable with [Token<T>]', () => {
      expectTypeOf<TestSubject>().parameters.toEqualTypeOf<[Token]>()
    })
  })

  describe('returns', () => {
    it('should return N', () => {
      expectTypeOf<TestSubject>().returns.toEqualTypeOf<Node>()
    })
  })
})
