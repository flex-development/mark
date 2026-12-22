/**
 * @file Type Tests - Tree
 * @module mark/tree/types/tests/unit-d/Tree
 */

import type { Node, Root } from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../tree.mts'

describe('unit-d:tree/types/Tree', () => {
  it('should equal Extract<Node, Root>', () => {
    expectTypeOf<TestSubject>().toEqualTypeOf<Extract<Node, Root>>()
  })
})
