/**
 * @file Type Tests - Extensions
 * @module mark/ast/types/tests/unit-d/Extensions
 */

import type {
  ExtensionPack,
  ExtensionPackList
} from '@flex-development/mark/ast'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../extensions.mts'

describe('unit-d:ast/types/Extensions', () => {
  it('should allow ExtensionPack', () => {
    expectTypeOf<TestSubject>().extract<ExtensionPack>().not.toBeNever()
  })

  it('should allow ExtensionPackList', () => {
    expectTypeOf<TestSubject>().extract<ExtensionPackList>().not.toBeNever()
  })
})
