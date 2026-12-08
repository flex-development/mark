/**
 * @file Nodes - RangeStart
 * @module examples/splat/ast/nodes/RangeStart
 */

import type { Data, Parent, RawContent } from '@flex-development/splat/ast'

/**
 * Info associated with range start points.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface RangeStartData extends Data {}

/**
 * The beginning of a range.
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface RangeStart extends Parent {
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
   * @see {@linkcode RangeStartData}
   *
   * @override
   */
  data?: RangeStartData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'rangeStart'
}

export type { RangeStart as default, RangeStartData }
