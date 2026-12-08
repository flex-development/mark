/**
 * @file Nodes - Wildcard
 * @module examples/splat/ast/nodes/Wildcard
 */

import type {
  Data,
  Literal
} from '@flex-development/splat/ast'

/**
 * Info associated with wildcards.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface WildcardData extends Data {}

/**
 * A wildcard character.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface Wildcard extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode WildcardData}
   *
   * @override
   */
  data?: WildcardData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'wildcard'

  /**
   * The serialized wildcard.
   *
   * @example
   *  '?'
   * @example
   *  '*'
   * @example
   *  '***'
   *
   * @override
   */
  value: string
}

export type { Wildcard as default, WildcardData }
