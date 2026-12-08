/**
 * @file Nodes - UnicodeEscape
 * @module examples/splat/ast/nodes/UnicodeEscape
 */

import type { Data, Literal } from '@flex-development/splat/ast'

/**
 * Info associated with unicode escape sequences.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface UnicodeEscapeData extends Data {}

/**
 * A unicode escape sequence.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface UnicodeEscape extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode UnicodeEscapeData}
   *
   * @override
   */
  data?: UnicodeEscapeData | undefined

  /**
   * Whether the escape sequence is malformed.
   */
  malformed?: boolean | null | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'unicodeEscape'

  /**
   * The escape sequence value, or `null` if the escape sequence is malformed.
   *
   * @override
   */
  value: string | null
}

export type { UnicodeEscape as default, UnicodeEscapeData }
