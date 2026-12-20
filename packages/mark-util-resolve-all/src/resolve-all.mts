/**
 * @file resolveAll
 * @module mark-util-resolve-all/resolveAll
 */

import type {
  Construct,
  Context,
  Event,
  Resolver
} from '@flex-development/mark/parse'

/**
 * Call all `resolveAll` handlers.
 *
 * Each distinct handler is called once, in the order it is first encountered.\
 * If multiple constructs share a handler, the handler is called only once per
 * invocation.\
 * Each handler receives the events returned by the previous handler and the
 * provided tokenization `context`.
 *
 * > 👉 **Note**: Handlers can mutate the event array or return a new array.\
 * > Use the returned array to continue processing the resolved events.\
 * > This function does not reassign `context.events` or mutate it directly.
 *
 * @see {@linkcode Construct.resolveAll}
 * @see {@linkcode Context}
 * @see {@linkcode Event}
 *
 * @this {void}
 *
 * @param {ReadonlyArray<Partial<Construct>>} constructs
 *  The constructs whose handlers may be called
 * @param {Event[]} events
 *  The current list of events
 * @param {Context} context
 *  The tokenization context
 * @return {Event[]}
 *  The list of resolved events.\
 *  If no handlers are called, `events` is returned unchanged
 */
function resolveAll(
  this: void,
  constructs: readonly Partial<Construct>[],
  events: Event[],
  context: Context
): Event[] {
  /**
   * The list of called resolvers.
   *
   * @const {WeakSet<Resolver>} called
   */
  const called: WeakSet<Resolver> = new WeakSet<Resolver>()

  /**
   * The index of the current construct.
   *
   * @var {number} i
   */
  let i: number = -1

  while (++i < constructs.length) {
    /**
     * The resolver.
     *
     * @const {Resolver | null | undefined} resolver
     */
    const resolver: Resolver | null | undefined = constructs[i]!.resolveAll

    if (resolver && !called.has(resolver)) {
      events = resolver(events, context)
      called.add(resolver)
    }
  }

  return events
}

export default resolveAll
