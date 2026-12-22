/**
 * @file Type Aliases - Enter
 * @module mark/tree/types/Enter
 */

import type { Token } from '@flex-development/mark/parse'
import type {
  Context,
  Node,
  OnEnterError
} from '@flex-development/mark/tree'

/**
 * Enter a node.
 *
 * @see {@linkcode Context}
 * @see {@linkcode Node}
 * @see {@linkcode OnEnterError}
 * @see {@linkcode Token}
 *
 * @this {Context}
 *
 * @param {Node} node
 *  The node
 * @param {Token} token
 *  The token associated with `node`
 * @param {OnEnterError | null | undefined} [onError]
 *  Handle the case where `token` is not properly closed
 * @return {undefined}
 */
type Enter = (
  this: Context,
  node: Node,
  token: Token,
  onError?: OnEnterError | null | undefined
) => undefined

export type { Enter as default }
