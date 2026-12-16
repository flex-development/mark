/**
 * @file Type Tests - ParseOptions
 * @module examples/docmark-util-types/interfaces/tests/unit-d/ParseOptions
 */

import type {
  Extension,
  FinalizeContext,
  InitialConstructs
} from '@flex-development/docmark-util-types'
import type { Nilable } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../parse-options.mts'

describe('unit-d:interfaces/ParseOptions', () => {
  it('should match [debug?: string | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('debug')
      .toEqualTypeOf<Nilable<string>>()
  })

  it('should match [extensions?: Extension[] | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('extensions')
      .toEqualTypeOf<Nilable<Extension[]>>()
  })

  it('should match [finalizeContext?: FinalizeContext | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('finalizeContext')
      .toEqualTypeOf<Nilable<FinalizeContext>>()
  })

  it('should match [initializers?: Partial<InitialConstructs> | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('initializers')
      .toEqualTypeOf<Nilable<Partial<InitialConstructs>>>()
  })
})
