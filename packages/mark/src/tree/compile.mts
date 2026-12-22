/**
 * @file compile
 * @module mark/tree/compile
 */

import type { Context, Node, Tree } from '@flex-development/mark/tree'

/**
 * Register syntax tree compilation types with the base compilation protocol.
 *
 * This module augments the base compilation registries with the tree
 * compilation context, syntax trees, and nodes.
 *
 * @example
 *  import type {} from '@flex-development/mark/tree/compile'
 */
declare module '@flex-development/mark/compile' {
  interface ContextMap {
    /**
     * The tree compilation context.
     *
     * @see {@linkcode Context}
     */
    mark: Context
  }

  interface CompileResultMap {
    /**
     * The trees produced during syntax tree compilation.
     *
     * @see {@linkcode Tree}
     */
    tree: Tree
  }

  interface CompileValueMap {
    /**
     * The nodes used as intermediate values during syntax tree compilation.
     *
     * @see {@linkcode Node}
     */
    node: Node
  }
}
