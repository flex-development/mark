/**
 * @file Content - segment
 * @module examples/splat/ast/content/segment
 */

import type { PatternContentMap } from '@flex-development/splat/ast'

/**
 * Union of registered nodes that can occur where pattern segment content
 * is expected.
 *
 * To register custom nodes, augment {@linkcode SegmentContentMap}.
 * They will be added to this union automatically.
 */
type SegmentContent = SegmentContentMap[keyof SegmentContentMap]

/**
 * Registry of nodes that can occur where {@linkcode SegmentContent}
 * is expected.
 *
 * This interface can be augmented to register custom nodes.
 *
 * @example
 *  declare module '@flex-development/splat/ast' {
 *    interface SegmentContentMap {
 *      custom: CustomNode
 *    }
 *  }
 *
 * @see {@linkcode PatternContentMap}
 *
 * @extends {PatternContentMap}
 */
interface SegmentContentMap extends PatternContentMap {
  segment: never
}

export type { SegmentContent, SegmentContentMap }
