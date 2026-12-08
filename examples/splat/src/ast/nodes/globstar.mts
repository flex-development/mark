/**
 * @file Nodes - Globstar
 * @module examples/splat/ast/nodes/Globstar
 */

import type { Data, Node } from '@flex-development/splat/ast'

/**
 * Info associated with globstars.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface GlobstarData extends Data {}

/**
 * A globstar.
 *
 * @see {@linkcode Node}
 *
 * @extends {Node}
 */
interface Globstar extends Node {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode GlobstarData}
   *
   * @override
   */
  data?: GlobstarData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'globstar'
}

export type { Globstar as default, GlobstarData }
