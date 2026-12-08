/**
 * @file Nodes - ControlCharacter
 * @module examples/splat/ast/nodes/ControlCharacter
 */

import type { Data, Literal } from '@flex-development/splat/ast'

/**
 * Info associated with control characters.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface ControlCharacterData extends Data {}

/**
 * A control character.
 *
 * @see {@linkcode Literal}
 *
 * @extends {Literal}
 */
interface ControlCharacter extends Literal {
  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode ControlCharacterData}
   *
   * @override
   */
  data?: ControlCharacterData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'controlCharacter'

  /**
   * The serialized control character.
   *
   * @override
   */
  value: string
}

export type { ControlCharacterData, ControlCharacter as default }
