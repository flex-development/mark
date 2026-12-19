/**
 * @file compile
 * @module mark/ast/compile
 */

import type { Context, Node, Tree } from '@flex-development/mark/ast'

/**
 * Register AST compilation types with the base compilation protocol.
 *
 * This module augments the base compilation registries with the AST
 * compilation context, syntax trees, and nodes.
 *
 * @example
 *  import type {} from '@flex-development/mark/ast/compile'
 */
declare module '@flex-development/mark/compile' {
  interface ContextMap {
    /**
     * The AST compilation context.
     *
     * @see {@linkcode Context}
     */
    mark: Context
  }

  interface CompileResultMap {
    /**
     * The syntax trees produced during AST compilation.
     *
     * @see {@linkcode Tree}
     */
    tree: Tree
  }

  interface CompileValueMap {
    /**
     * The nodes used as intermediate values during AST compilation.
     *
     * @see {@linkcode Node}
     */
    node: Node
  }
}
