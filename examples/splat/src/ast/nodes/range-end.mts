/**
 * @file Nodes - RangeEnd
 * @module examples/splat/ast/nodes/RangeEnd
 */

import type { Data, Parent, RawContent } from '@flex-development/splat/ast'

/**
 * Info associated with range end points.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface RangeEndData extends Data {}

/**
 * The end of a range.
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface RangeEnd extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode RawContent}
   *
   * @override
   */
  children: [RawContent]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode RangeEndData}
   *
   * @override
   */
  data?: RangeEndData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'rangeEnd'
}

export type { RangeEnd as default, RangeEndData }
