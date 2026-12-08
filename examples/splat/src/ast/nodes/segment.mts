/**
 * @file Nodes - Segment
 * @module examples/splat/ast/nodes/Segment
 */

import type {
  Data,
  Parent,
  SegmentContent
} from '@flex-development/splat/ast'

/**
 * Info associated with pattern segments.
 *
 * @see {@linkcode Data}
 *
 * @extends {Data}
 */
interface SegmentData extends Data {}

/**
 * A pattern segment.
 *
 * @see {@linkcode Parent}
 *
 * @extends {Parent}
 */
interface Segment extends Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode SegmentContent}
   *
   * @override
   */
  children: SegmentContent[]

  /**
   * Info from the ecosystem.
   *
   * @see {@linkcode SegmentData}
   *
   * @override
   */
  data?: SegmentData | undefined

  /**
   * The node type.
   *
   * @override
   */
  type: 'segment'
}

export type { Segment as default, SegmentData }
