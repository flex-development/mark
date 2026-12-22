/**
 * @file compiler
 * @module examples/splat/compile/compiler
 */

import { createCompiler } from '@flex-development/mark-compiler/tree'
import type {
  Compile,
  CompileContext
} from '@flex-development/mark/tree'
import type { Options } from '@flex-development/splat/compile'
import tree from './extensions/tree.mts'

export default compiler

/**
 * Create an AST compiler.
 *
 * > 👉 The compiler only understands complete buffering, not streaming.
 *
 * @this {void}
 *
 * @param {Options | null | undefined} [options]
 *  The configuration options
 * @return {Compile}
 *  The splat AST compiler
 */
function compiler(this: void, options?: Options | null | undefined): Compile {
  /**
   * The event compilation context.
   *
   * @const {CompileContext} context
   */
  const context: CompileContext = createCompiler({
    extensions: [tree, options?.extensions ?? []],
    from: options?.from
  })

  return context.compile
}
