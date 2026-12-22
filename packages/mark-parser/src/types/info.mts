/**
 * @file Type Aliases - Info
 * @module mark-parser/types/Info
 */

import type { Restore } from '@flex-development/mark-parser'

/**
 * Stored tokenizer state.
 */
type Info = {
  /**
   * The last known length of the event list.
   */
  from: number

  /**
   * Restore the stored tokenizer state.
   *
   * @see {@linkcode Restore}
   */
  restore: Restore
}

export type { Info as default }
