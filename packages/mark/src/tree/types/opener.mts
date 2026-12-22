/**
 * @file Type Aliases - Opener
 * @module mark/tree/types/Opener
 */

import type { TokenType } from '@flex-development/mark/parse'
import type { CreateNode, Handle, Node } from '@flex-development/mark/tree'

/**
 * Create an `enter` event handler that creates and enters a node.
 *
 * @see {@linkcode CreateNode}
 * @see {@linkcode Handle}
 * @see {@linkcode Node}
 * @see {@linkcode TokenType}
 *
 * @template {Node} N
 *  The node to create and enter
 * @template {TokenType} T
 *  The event token type
 *
 * @this {void}
 *
 * @param {CreateNode<N, T>} create
 *  Create the node to enter
 * @param {Handle<T> | null | undefined} [and]
 *  An additional handle to run after entering the node
 * @return {Handle<T>}
 *  The `enter` event handler
 */
type Opener = <N extends Node, T extends TokenType>(
  this: void,
  create: CreateNode<N, T>,
  and?: Handle<T> | null | undefined
) => Handle<T>

export type { Opener as default }
