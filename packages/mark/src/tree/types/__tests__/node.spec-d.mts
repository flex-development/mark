/**
 * @file Type Tests - Node
 * @module mark/tree/types/tests/unit-d/Node
 */

import type { NodeMap } from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../node.mts'

describe('unit-d:tree/types/Node', () => {
  it('should equal NodeMap[keyof NodeMap]', () => {
    expectTypeOf<TestSubject>().toEqualTypeOf<NodeMap[keyof NodeMap]>()
  })
})
