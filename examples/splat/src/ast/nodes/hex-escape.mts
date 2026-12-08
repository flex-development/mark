/**
 * @file Nodes - HexEscape
 * @module examples/splat/ast/nodes/HexEscape
 */

import type { Data, Literal } from '@flex-development/splat/ast'

/**
 * Info associated with hexadecimal escape sequences.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface HexEscapeData extends Data {}

/**
 * A hexadecimal escape sequence.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface HexEscape extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode HexEscapeData}
   *
   * @override
   */
  data?: HexEscapeData | undefined

  /**
   * Whether the escape sequence is malformed.
   */
  malformed?: boolean | null | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'hexEscape'

  /**
   * The escape sequence value, or `null` if the escape sequence is malformed.
   *
   * @override
   */
  value: string | null
}

export type { HexEscape as default, HexEscapeData }
