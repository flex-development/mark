/**
 * @file Type Aliases - LineEnding
 * @module mark-util-character/types/LineEnding
 */

import type { codes } from '@flex-development/mark-util-symbol'

/**
 * Union of codes representing a line ending.
 *
 * @see {@linkcode codes.carriageReturnLineFeed}
 * @see {@linkcode codes.carriageReturn}
 * @see {@linkcode codes.cr}
 * @see {@linkcode codes.lf}
 * @see {@linkcode codes.lineFeed}
 */
type LineEnding =
  | typeof codes.carriageReturn
  | typeof codes.carriageReturnLineFeed
  | typeof codes.cr
  | typeof codes.lf
  | typeof codes.lineFeed

export type { LineEnding as default }
