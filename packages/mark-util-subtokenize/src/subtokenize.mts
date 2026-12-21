/**
 * @file subtokenize
 * @module mark-util-subtokenize/subtokenize
 */

import { ev } from '@flex-development/mark-util-symbol'
import type { ContentType, Event } from '@flex-development/mark/parse'
import { ok } from 'devlop'
import subcontent from './subcontent.mts'

export default subtokenize

/**
 * Tokenize embedded content.
 *
 * Some tokens declare a {@linkcode ContentType}.\
 * These tokens do not contain fully parsed content themselves.
 * Tokens with a `chunk*` (i.e. `chunkMarkdown`, `chunkDocument`, `chunkFlow`)
 * type and a `contentType` act as containers for another tokenizer.
 *
 * For example:
 *
 * ```text
 * comment
 * └─ chunkComment
 * ```
 *
 * A `chunkComment` token may contain embedded syntax.\
 * This function replaces those chunk tokens with the events produced by their
 * child tokenizer.
 *
 * Linked chunks are handled as one logical stream, but child events are spliced
 * back into the same positions as the original chunk tokens.\
 * This preserves surrounding events such as ones for `commentLinePrefix`.
 *
 * Tokens with unregistered content types are skipped.
 *
 * > 👉 **Note**: Mutates `events`.
 *
 * @see {@linkcode Event}
 *
 * @this {void}
 *
 * @param {Event[]} events
 *  The current list of events
 * @return {boolean}
 *  Whether no subtokens (embedded content) were found
 */
function subtokenize(this: void, events: Event[]): boolean {
  /**
   * Whether subtokens were found.
   *
   * @var {boolean} found
   */
  let found: boolean = false

  /**
   * The index of the current event.
   *
   * @var {number} index
   */
  let index: number = -1

  while (++index < events.length) {
    ok(events[index], 'expected `events[index]`')
    const [event, token, self] = events[index]!

    // tokenize embedded content.
    if (
      // only `enter` events can introduce embedded content.
      event === ev.enter &&
      // tokens without a content type are already fully tokenized.
      token.contentType &&
      // registered parser required.
      typeof self.parser[token.contentType] !== 'undefined'
    ) {
      subcontent(events, index)
      found = true
      index-- // revisit inserted events, so child chunks are also tokenized.
    }
  }

  return !found
}
