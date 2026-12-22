import type { Root } from '@flex-development/mark/tree'
import type unist from 'unist'

declare module '@flex-development/mark/tree' {
  interface Extension {
    canContainEols?: string[] | null | undefined
  }

  interface FragmentChildMap {
    mark: unist.Node
  }

  interface NodeMap {
    literal: unist.Literal
    node: unist.Node
    parent: unist.Parent
    root: Root
  }
}
