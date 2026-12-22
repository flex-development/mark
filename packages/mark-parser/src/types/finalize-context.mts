/**
 * @file Type Aliases - FinalizeContext
 * @module mark-parser/types/FinalizeContext
 */

import type {
  Context,
  InitialConstruct,
  InitialConstructs
} from '@flex-development/mark/parse'

/**
 * Finalize the tokenization context.
 *
 * This hook is called after the base tokenization context has been configured
 * and before the initial construct starts tokenizing.\
 * It can be used to customize `context` fields, lifecycle hooks,
 * and other tokenizer behavior.
 *
 * @see {@linkcode Context}
 * @see {@linkcode InitialConstruct}
 * @see {@linkcode InitialConstructs}
 *
 * @this {void}
 *
 * @param {Context} context
 *  The tokenization context
 * @param {InitialConstruct | Partial<InitialConstructs>} initialize
 *  The initial construct, or the record of initial constructs
 * @return {null | undefined | void}
 *  Nothing
 */
type FinalizeContext = (
  this: void,
  context: Context,
  initialize: InitialConstruct | Partial<InitialConstructs>
) => null | undefined | void

export type { FinalizeContext as default }
