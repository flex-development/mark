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
 * @see {@linkcode Construct.resolveAll}
 * @see {@linkcode Context}
 * @see {@linkcode Event}
 *
 * @this {void}
 *
 * @param {Partial<Construct>[]} constructs
 *  The list of constructs
 * @param {Event[]} events
 *  The list of events
 * @param {Context} context
 *  The tokenization context
 * @return {Event[]}
 *  The list of changed events
 */
function resolveAll(
  this: void,
  constructs: Partial<Construct>[],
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
