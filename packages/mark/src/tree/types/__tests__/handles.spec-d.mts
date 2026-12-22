/**
 * @file Type Tests - Handles
 * @module mark/tree/types/tests/unit-d/Handles
 */

import type { TokenType } from '@flex-development/mark/parse'
import type { Handle } from '@flex-development/mark/tree'
import type { Nilable } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../handles.mts'

describe('unit-d:tree/types/Handles', () => {
  it('should extend Partial<Record<TokenType, Handle<any> | null | undefined>>', () => {
    // Arrange
    type Expect = Partial<Record<TokenType, Nilable<Handle<any>>>>

    // Expect
    expectTypeOf<TestSubject>().toExtend<Expect>()
  })
})
