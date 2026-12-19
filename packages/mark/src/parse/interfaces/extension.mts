/**
 * @file Interfaces - Extension
 * @module mark/parse/interfaces/Extension
 */

import type {
  ContentExtensions,
  Disable,
  Settings
} from '@flex-development/mark/parse'

/**
 * A syntax extension.
 *
 * Syntax extensions define constructs to try when tokenizing content.\
 * Constructs are typically organized by content type and initial character
 * code.
 *
 * Syntax extensions can also define settings and additional hooks.
 *
 * This interface can be augmented to register custom fields.
 *
 * @example
 *  declare module '@flex-development/mark/parse' {
 *    interface Extension {
 *      attentionMarkers?: AttentionMarkers | null | undefined
 *    }
 *  }
 *
 * @see {@linkcode ContentExtensions}
 *
 * @extends {ContentExtensions}
 */
interface Extension extends ContentExtensions {
  /**
   * The disabled construct settings.
   *
   * @see {@linkcode Disable}
   */
  disable?: Disable | null | undefined

  /**
   * Additional settings.
   *
   * @see {@linkcode Settings}
   */
  settings?: Settings | null | undefined
}

export type { Extension as default }
