/**
 * @file Nodes - CharacterEscape
 * @module examples/splat/ast/nodes/CharacterEscape
 */

import type { Data, Literal } from '@flex-development/splat/ast'

/**
 * Info associated with character escape sequences.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface CharacterEscapeData extends Data {}

/**
 * A character escape sequence.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface CharacterEscape extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode CharacterEscapeData}
   *
   * @override
   */
  data?: CharacterEscapeData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'characterEscape'

  /**
   * The escaped character.
   *
   * @override
   */
  value: string
}

export type { CharacterEscapeData, CharacterEscape as default }
