/**
 * @file Nodes - PunctuationMark
 * @module examples/splat/ast/nodes/PunctuationMark
 */

import type { Data, Literal } from '@flex-development/splat/ast'

/**
 * Info associated with punctuation marks.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface PunctuationMarkData extends Data {}

/**
 * A punctuation mark.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface PunctuationMark extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode PunctuationMarkData}
   *
   * @override
   */
  data?: PunctuationMarkData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'punctuationMark'

  /**
   * The serialized punctuator.
   *
   * @override
   */
  value: string
}

export type { PunctuationMark as default, PunctuationMarkData }
