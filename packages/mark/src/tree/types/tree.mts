/**
 * @file Type Aliases - Tree
 * @module mark/tree/types/Tree
 */

import type { Node, NodeMap, Root } from '@flex-development/mark/tree'

/**
 * A syntax tree.
 *
 * This is a union of registered nodes assignable to {@linkcode Root},
 * or `never` if no such nodes are registered.
 *
 * To register a custom root, augment {@linkcode NodeMap}.
 *
 * @see {@linkcode Node}
 */
type Tree = Extract<Node, Root>

export type { Tree as default }
