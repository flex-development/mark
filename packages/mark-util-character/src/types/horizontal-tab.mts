/**
 * @file Type Aliases - HorizontalTab
 * @module mark-util-character/types/HorizontalTab
 */

import type { codes } from '@flex-development/mark-util-symbol'

/**
 * Union of codes representing a horizontal tab.
 *
 * @see {@linkcode codes.horizontalTab}
 * @see {@linkcode codes.ht}
 */
type HorizontalTab = typeof codes.horizontalTab | typeof codes.ht

export type { HorizontalTab as default }
