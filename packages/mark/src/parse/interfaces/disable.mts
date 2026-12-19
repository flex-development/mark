/**
 * @file Interfaces - Disable
 * @module mark/parse/interfaces/Disable
 */

import type { ConstructName } from '@flex-development/mark/parse'

/**
 * Disabled construct settings.
 */
interface Disable {
  /**
   * The list of disabled construct names.
   *
   * @see {@linkcode ConstructName}
   */
  null?: ConstructName[] | null | undefined
}

export type { Disable as default }
