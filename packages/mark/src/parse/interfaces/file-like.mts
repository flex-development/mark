/**
 * @file Interfaces - FileLike
 * @module mark/parse/interfaces/FileLike
 */

import type { Value } from '@flex-development/mark/parse'

/**
 * A file-like structure.
 */
interface FileLike {
  /**
   * The contents of the file.
   *
   * @see {@linkcode Value}
   */
  value: Value
}

export type { FileLike as default }
