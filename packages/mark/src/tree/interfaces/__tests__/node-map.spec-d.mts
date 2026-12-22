/**
 * @file Type Tests - NodeMap
 * @module mark/tree/interfaces/tests/unit-d/NodeMap
 */

import type { Fragment } from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../node-map.mts'

describe('unit-d:tree/interfaces/NodeMap', () => {
  it('should match [fragment: Fragment]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('fragment')
      .toEqualTypeOf<Fragment>()
  })
})
