/**
 * @file Nodes - Literal
 * @module examples/splat/ast/nodes/Literal
 */

import type { Node } from '@flex-development/splat/ast'

/**
 * An abstract node containing a scalar value.
 *
 * @see {@linkcode Node}
 *
 * @extends {Node}
 */
interface Literal extends Node {
  /**
   * The scalar value.
   */
  value: number | string | null | undefined
}

export type { Literal as default }
