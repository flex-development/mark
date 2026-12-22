import type {} from '@flex-development/mark/tree'
import type { Root } from '@flex-development/splat/ast'
import type { InclusiveDescendant } from '@flex-development/unist-util-types'

declare module '@flex-development/mark/tree' {
  type SplatNodes = InclusiveDescendant<Root>
  type Nodes = { [T in SplatNodes['type']]: Extract<SplatNodes, { type: T }> }

  interface NodeMap extends Nodes {}
}
