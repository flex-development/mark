/**
 * @file Type Aliases - Disable
 * @module mark/parse/types/Disable
 */

import type { ConstructName } from '@flex-development/mark/parse'

/**
 * Disabled construct settings.
 */
type Disable = {
  /**
   * The list of disabled construct names.
   *
   * @see {@linkcode ConstructName}
   */
  null?: ConstructName[] | null | undefined
}

export type { Disable as default }
