/**
 * @file Type Aliases - FinalizeContext
 * @module mark-compiler/compile/types/FinalizeContext
 */

import type { Options } from '@flex-development/mark-compiler/compile'
import type { Context } from '@flex-development/mark/compile'

/**
 * Finalize the compilation context.
 *
 * This hook is called after the base compilation context has been created
 * and before extensions are merged into its configuration.\
 * It can be used to configure `context` and its operations.
 *
 * @see {@linkcode Context}
 * @see {@linkcode Options}
 *
 * @this {void}
 *
 * @param {Context} context
 *  The event compilation context
 * @param {Options} options
 *  The options used to create the compiler
 * @return {null | undefined | void}
 *  Nothing
 */
type FinalizeContext = (
  this: void,
  context: Context,
  options: Options
) => null | undefined | void

export type { FinalizeContext as default }
