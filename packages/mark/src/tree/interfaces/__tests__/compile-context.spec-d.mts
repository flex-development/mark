/**
 * @file Type Tests - CompileContext
 * @module mark/tree/interfaces/tests/unit-d/CompileContext
 */

import type * as compile from '@flex-development/mark/compile'
import type {
  Buffer,
  Compile,
  CompileData,
  Config,
  Enter,
  Exit,
  Node,
  Resume,
  StackedToken
} from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../compile-context.mts'

describe('unit-d:tree/interfaces/CompileContext', () => {
  it('should extend compile.CompileContext', () => {
    expectTypeOf<TestSubject>().toExtend<compile.CompileContext>()
  })

  it('should match [buffer: Buffer]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('buffer').toEqualTypeOf<Buffer>()
  })

  it('should match [compile: Compile]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('compile')
      .toEqualTypeOf<Compile>()
  })

  it('should match [config: Config]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('config').toEqualTypeOf<Config>()
  })

  it('should match [data: CompileData]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('data')
      .toEqualTypeOf<CompileData>()
  })

  it('should match [enter: Enter]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('enter').toEqualTypeOf<Enter>()
  })

  it('should match [exit: Exit]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('exit').toEqualTypeOf<Exit>()
  })

  it('should match [resume: Resume]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('resume').toEqualTypeOf<Resume>()
  })

  it('should match [stack: Node[]]', () => {
    expectTypeOf<TestSubject>().toHaveProperty('stack').toEqualTypeOf<Node[]>()
  })

  it('should match [tokenStack: StackedToken[]]', () => {
    expectTypeOf<TestSubject>()
      .toHaveProperty('tokenStack')
      .toEqualTypeOf<StackedToken[]>()
  })
})
