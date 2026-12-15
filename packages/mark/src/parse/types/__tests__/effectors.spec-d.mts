/**
 * @file Type Tests - Effectors
 * @module mark/parse/types/tests/unit-d/Effectors
 */

import type { IfNever } from '@flex-development/mark/core'
import type { EffectorsMap, Effects } from '@flex-development/mark/parse'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../effectors.mts'

describe('unit-d:parse/types/Effectors', () => {
  it('should equal IfNever<keyof EffectorsMap, Effects, EffectorsMap[keyof EffectorsMap]>', () => {
    // Arrange
    type Registered = EffectorsMap[keyof EffectorsMap]
    type Expect = IfNever<keyof EffectorsMap, Effects, Registered>

    // Expect
    expectTypeOf<TestSubject>().toEqualTypeOf<Expect>()
  })
})
