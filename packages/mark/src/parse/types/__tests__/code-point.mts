/**
 * @file Type Tests - CodePoint
 * @module mark/parse/types/tests/unit-d/CodePoint
 */

import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../code-point.mts'

describe('unit-d:parse/types/CodePoint', () => {
  it('should equal number', () => {
    expectTypeOf<TestSubject>().toEqualTypeOf<number>()
  })
})
