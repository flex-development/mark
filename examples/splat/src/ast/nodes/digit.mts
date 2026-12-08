/**
 * @file Nodes - Digit
 * @module examples/splat/ast/nodes/Digit
 */

import type { Data, Literal } from '@flex-development/splat/ast'

/**
 * Info associated with digits.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface DigitData extends Data {}

/**
 * A digit.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface Digit extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode DigitData}
   *
   * @override
   */
  data?: DigitData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'digit'

  /**
   * The serialized digit.
   *
   * @override
   */
  value: number
}

export type { Digit as default, DigitData }
