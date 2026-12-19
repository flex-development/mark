/**
 * @file Interfaces - ConstructRecord
 * @module mark/parse/interfaces/ConstructRecord
 */

import type { CodePoint, ConstructPack } from '@flex-development/mark/parse'

/**
 * Several constructs, mapped from their initial codes.
 */
interface ConstructRecord {
  /**
   * The constructs to try for the specified initial character code.
   *
   * @see {@linkcode CodePoint}
   * @see {@linkcode ConstructPack}
   */
  [code: CodePoint]: ConstructPack | null | undefined

  /**
   * The constructs to try for any initial character code.
   *
   * @see {@linkcode ConstructPack}
   */
  null?: ConstructPack | null | undefined
}

export type { ConstructRecord as default }
