import type { CompileContext, Root } from '@flex-development/mark/tree'
import type unist from 'unist'

declare module '@flex-development/mark/tree' {
  interface ContextMap {
    mark: CompileContext
  }

  interface FragmentChildMap {
    mark: unist.Node
  }

  interface NodeMap {
    root: Root
  }
}
