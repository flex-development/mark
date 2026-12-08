/**
 * @file Nodes - NulEscape
 * @module examples/splat/ast/nodes/NulEscape
 */

import type { Data, Literal } from '@flex-development/splat/ast'

/**
 * Info associated with nul escape sequences.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface NulEscapeData extends Data {}

/**
 * A nul escape sequence.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface NulEscape extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode NulEscapeData}
   *
   * @override
   */
  data?: NulEscapeData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'nulEscape'

  /**
   * The escaped sequence value.
   *
   * @override
   */
  value: 0
}

export type { NulEscape as default, NulEscapeData }
