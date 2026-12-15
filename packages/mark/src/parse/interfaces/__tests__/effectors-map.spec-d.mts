/**
 * @file Type Tests - EffectorsMap
 * @module mark/parse/interfaces/tests/unit-d/EffectorsMap
 */

import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../effectors-map.mts'

describe('unit-d:parse/interfaces/EffectorsMap', () => {
  it('should register tokenization effectors', () => {
    expectTypeOf<keyof TestSubject>().toBeNever()
  })
})
