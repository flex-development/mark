/**
 * @file create
 * @module mark-compiler/tree/create
 */

import point from '#internal/point'
import positionTree from '#internal/position-tree'
import compiler from '@flex-development/mark-compiler/compile'
import type { Options } from '@flex-development/mark-compiler/tree'
import type { Position, Token } from '@flex-development/mark/parse'
import type {
  CompileContext,
  Context,
  Node,
  Tree
} from '@flex-development/mark/tree'
import type {} from '@flex-development/mark/tree/compile'
import { u } from '@flex-development/unist-util-builder'
import { ok } from 'devlop'

export default create

/**
 * Create an event compiler that produces a syntax tree.
 *
 * The compiler specializes the base event compilation protocol with operations
 * for creating, entering, exiting, and buffering nodes.
 *
 * Nodes are appended to their parents when entered,
 * and their positions are established using the associated tokens.\
 * The position of the root node is established using the event stream.
 *
 * > 👉 **Note**: A compilation context is intended for a single compilation.\
 * > Create a new context for each compilation.
 *
 * @see {@linkcode Context}
 * @see {@linkcode Options}
 *
 * @this {void}
 *
 * @param {Options | null | undefined} [options]
 *  Options for creating the compiler
 * @return {Context}
 *  The event compilation context
 */
function create(
  this: void,
  options?: Options | null | undefined
): Context {
  return compiler({
    ...options,
    buffer,
    enter,
    exit,
    // @ts-expect-error(2322): `options` parameters do not match.
    // `Options` from `/tree` does not extend `Options` from `/compile`.
    finalizeContext: options?.finalizeContext,
    initialize,
    serializeValue: options?.serializeNode
  })

  /**
   * Start capturing output into a temporary node.
   *
   * @this {CompileContext}
   *
   * @return {undefined}
   */
  function buffer(this: CompileContext): undefined {
    return void this.stack.push(u('fragment', []))
  }

  /**
   * Enter a node.
   *
   * @this {CompileContext}
   *
   * @param {Node} node
   *  The node to enter
   * @param {Token} token
   *  The corresponding token
   * @return {undefined}
   */
  function enter(this: CompileContext, node: Node, token: Token): undefined {
    /**
     * The last node on the stack.
     *
     * @const {Node | undefined} parent
     */
    const parent: Node | undefined = this.stack.at(-1)

    ok(parent, 'expected `parent`')
    ok('children' in parent, 'expected parent node')

    parent.children.push(node)
    node.position = { start: point(token.start) } as Position

    return void node
  }

  /**
   * Exit a node.
   *
   * @this {CompileContext}
   *
   * @param {Node} node
   *  The exited node
   * @param {Token} token
   *  The corresponding token
   * @return {undefined}
   * @throws {Error}
   *  If the token stack is empty
   */
  function exit(this: CompileContext, node: Node, token: Token): undefined {
    ok(node.type !== 'fragment', 'unexpected fragment `exit`ed')
    ok(node.position, 'expected `node.position` to be defined')
    node.position.end = point(token.end)
    return void token
  }

  /**
   * Create the initial syntax tree.
   *
   * @this {CompileContext}
   *
   * @return {Tree}
   *  The initial syntax tree
   */
  function initialize(this: CompileContext): Tree {
    // position the tree before transforms are applied.
    this.config.postprocess.unshift(positionTree)

    // create the initial tree.
    return u('root', {
      children: [],
      position: { end: point(this.from), start: point(this.from) }
    })
  }
}
