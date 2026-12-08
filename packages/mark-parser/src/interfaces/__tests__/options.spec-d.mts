/**
 * @file Type Tests - Options
 * @module mark-parser/interfaces/tests/unit-d/Options
 */

import type {
  FinalizeContext,
  Initialize
} from '@flex-development/mark-parser'
import type {
  CodeCheck,
  CodePoint,
  CreateExtensions,
  CreateToken,
  Extensions,
  Point
} from '@flex-development/mark/parse'
import type { Nilable } from '@flex-development/tutils'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../options.mts'

describe('unit-d:interfaces/Options', () => {
  it('should match [break?: CodeCheck | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('break')
      .toEqualTypeOf<Nilable<CodeCheck>>()
  })

  it('should match [breakcode?: CodePoint | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('breakcode')
      .toEqualTypeOf<Nilable<CodePoint>>()
  })

  it('should match [debug?: string | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('debug')
      .toEqualTypeOf<Nilable<string>>()
  })

  it('should match [eol?: CodeCheck | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('eol')
      .toEqualTypeOf<Nilable<CodeCheck>>()
  })

  it('should match [extensions?: CreateExtensions | Extensions | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('extensions')
      .toEqualTypeOf<Nilable<CreateExtensions | Extensions>>()
  })

  it('should match [finalizeContext?: FinalizeContext | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('finalizeContext')
      .toEqualTypeOf<Nilable<FinalizeContext>>()
  })

  it('should match [from?: Point | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('from')
      .toEqualTypeOf<Nilable<Point>>()
  })

  it('should match [initialize: Initialize]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('initialize')
      .toEqualTypeOf<Initialize>()
  })

  it('should match [token?: CreateToken | null | undefined]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('token')
      .toEqualTypeOf<Nilable<CreateToken>>()
  })
})
