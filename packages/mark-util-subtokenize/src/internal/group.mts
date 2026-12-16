/**
 * @file Internal - group
 * @module mark-util-subtokenize/internal/group
 */

import { ev } from '@flex-development/mark-util-symbol'
import type { Event, Token } from '@flex-development/mark/parse'
import { ok } from 'devlop'

export default group

/**
 * Determine if `child` fits into `bucket`.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Event} child
 *  The current child event
 * @param {Token} linked
 *  The current linked token
 * @param {Event[]} bucket
 *  The list of child events within the range of the current `linked` token
 * @param {WeakSet<Token>} seen
 *  The list of child tokens that have already been seen
 * @return {number | undefined}
 *  The current `bucket` length if the event was added,`-1` if the event should
 *  be discarded, or `undefined` if `bucket` is filled
 */
function group(
  this: void,
  child: Event,
  linked: Token,
  bucket: Event[],
  seen: WeakSet<Token>
): number | undefined {
  const [event, token] = child

  // child token lies entirely within a gap between linked tokens.
  if (
    linked.previous &&
    linked.previous.end.offset < linked.start.offset &&
    token.start.offset >= linked.previous.end.offset &&
    token.start.offset < linked.start.offset &&
    token.end.offset <= linked.start.offset &&
    token.end.offset > token.start.offset
  ) {
    ok(!seen.has(token), 'expected not to have added `token` to `bucket`')
    return -1
  }

  // entering or exiting a token that starts and ends on the same line.
  if (token.start.line === token.end.line) {
    // child token belongs to a different bucket.
    // the token starts at or after the end of the current linked token
    // and ends after the current linked token.
    if (
      token.start.offset >= linked.end.offset &&
      token.end.offset > linked.end.offset
    ) {
      ok(!seen.has(token), 'expected not to have added `token` to `bucket`')
      return -1
    }

    // child token already added to bucket.
    if (seen.has(token)) {
      ok(event === ev.enter, 'expected sameline token `enter` event')
      return bucket.unshift(child)
    }

    // we move from back to front.
    ok(event === ev.exit, 'expected sameline token `exit` event')

    // exiting a sameline token.

    // child token belongs to a different linked token.
    if (oor(token, linked)) return void child

    // mark token as seen and add child event to bucket.
    seen.add(token)
    return bucket.unshift(child)
  }

  // at a line ending.
  if (
    token.start._bufferIndex < 0 &&
    token.end._bufferIndex < 0 &&
    token.start._graphIndex < 0 &&
    token.end._graphIndex < 0 &&
    token.end.offset !== token.start.offset
  ) {
    // line ending already added to bucket.
    if (seen.has(token)) {
      ok(event === ev.enter, 'expected line ending `enter` event')
      return bucket.unshift(child)
    }

    // we move from back to front.
    ok(event === ev.exit, 'expected line ending `exit` event')

    // exiting a line ending.
    // the line ending may or may not belong to the current linked token.
    // the linked token represents a blank or non-blank line.
  }

  // exiting a token that spans multiple lines.
  if (event === ev.exit) {
    // child token belongs to a different linked token.
    if (oor(token, linked)) return void child

    // child token belongs to the current linked token.
    // the token ends before or at linked token's end.
    seen.add(token) // mark token as seen.
    return bucket.unshift(child) // add to bucket.
  }

  // entering a multiline token.
  ok(seen.has(token), 'expected to have seen multiline `token`')
  return bucket.unshift(child)
}

/**
 * Check if `token` is **not** in the range of the current `linked` token.
 *
 * @internal
 *
 * @this {void}
 *
 * @param {Token} token
 *  The child token
 * @param {Token} linked
 *  The current linked token
 * @return {boolean}
 *  Whether bucketing should stop before `token` is added
 */
function oor(this: void, token: Token, linked: Token): boolean {
  return (
    // token ends before the linked token starts...
    token.end.offset < linked.start.offset ||
    // ...where the linked token starts...
    (
      token.end.offset === linked.start.offset &&
      token.start.offset !== token.end.offset && // empty token.
      (
        !linked.previous ||
        linked.previous.end.offset >= linked.start.offset
      )
    ) ||
    // ...or after the linked token ends.
    token.end.offset > linked.end.offset
  )
}
