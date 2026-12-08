/**
 * @file Nodes - Letter
 * @module examples/splat/ast/nodes/Letter
 */

import type { Data, Literal } from '@flex-development/splat/ast'

/**
 * Info associated with letters.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface LetterData extends Data {}

/**
 * A letter.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface Letter extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode LetterData}
   *
   * @override
   */
  data?: LetterData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'letter'

  /**
   * The serialized letter.
   *
   * @override
   */
  value: string
}

export type { Letter as default, LetterData }
