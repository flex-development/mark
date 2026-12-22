/**
 * @file Interfaces - CompileContext
 * @module mark/tree/interfaces/CompileContext
 */

import type * as compile from '@flex-development/mark/compile'
import type { Event, Token } from '@flex-development/mark/parse'
import type {
  Buffer,
  Compile,
  CompileData,
  Config,
  Enter,
  Exit,
  Node,
  Resume,
  StackedToken,
  Tree
} from '@flex-development/mark/tree'

/**
 * The event compilation context.
 *
 * Event compilation consumes the {@linkcode Event}s of a parser to produce a
 * syntax {@linkcode Tree}.
 *
 * During compilation, event handlers orchestrate {@linkcode Node} creation,
 * {@linkcode enter} nodes onto the {@linkcode stack}, and {@linkcode exit}
 * them later.
 *
 * The compilation {@linkcode config} defines how {@linkcode Token} types map to
 * compilation behavior. It also defines hooks for preprocessing events,
 * postprocessing the syntax tree, and applying transforms.
 *
 * This compile context API specializes in producing syntax trees.\
 * Compilation results are syntax trees and intermediate values are nodes.
 *
 * {@linkcode NodeMap} can be augmented to support custom libraries.
 *
 * > 👉 **Note**: Include a type-only import of
 * > `@flex-development/mark/tree/compile` to register the tree compilation
 * > context, nodes, and trees with the base compilation protocol:
 * >
 * > ```ts
 * > import type {} from '@flex-development/mark/tree/compile'
 * > ```
 *
 * @see {@linkcode compile.CompileContext}
 *
 * @extends {compile.CompileContext}
 */
interface CompileContext extends compile.CompileContext {
  /**
   * Start capturing output into a temporary node.
   *
   * Captured nodes can later be serialized with {@linkcode resume}.
   *
   * @see {@linkcode Buffer}
   *
   * @override
   */
  buffer: Buffer

  /**
   * Turn parser events into a syntax {@linkcode Tree}.
   *
   * @see {@linkcode Compile}
   *
   * @override
   */
  compile: Compile

  /**
   * The compilation configuration.
   *
   * @see {@linkcode Config}
   *
   * @override
   */
  config: Config

  /**
   * The registry of tracked data during compilation.
   *
   * @see {@linkcode CompileData}
   *
   * @override
   */
  data: CompileData

  /**
   * Enter a node.
   *
   * @see {@linkcode Enter}
   *
   * @override
   */
  enter: Enter

  /**
   * Exit a node.
   *
   * @see {@linkcode Exit}
   *
   * @override
   */
  exit: Exit

  /**
   * Stop {@linkcode buffer}ing and serialize the captured node.
   *
   * @see {@linkcode Resume}
   *
   * @override
   */
  resume: Resume

  /**
   * The node stack.
   *
   * @see {@linkcode Node}
   *
   * @override
   */
  stack: Node[]

  /**
   * The stack of open tokens and their associated error handlers.
   *
   * @see {@linkcode StackedToken}
   *
   * @override
   */
  tokenStack: StackedToken[]
}

export type { CompileContext as default }
