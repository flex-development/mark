/**
 * @file Content - content
 * @module examples/splat/ast/content/content
 */

import type {
  BracketExpressionContent,
  PatternContent,
  RawContent,
  SegmentContent
} from '@flex-development/splat/ast'

/**
 * Union of registered content model nodes.
 *
 * Nodes are grouped by content type, if applicable.
 * Each node in `splat` falls into one or more categories of `Content`.
 *
 * @see {@linkcode BracketExpressionContent}
 * @see {@linkcode PatternContent}
 * @see {@linkcode RawContent}
 * @see {@linkcode SegmentContent}
 */
type Content =
  | BracketExpressionContent
  | PatternContent
  | RawContent
  | SegmentContent

export type { Content as default }
