/**
 * @file Interfaces - Options
 * @module mark-compiler/tree/interfaces/Options
 */

import type { FinalizeContext } from '@flex-development/mark-compiler/tree'
import type { Point } from '@flex-development/mark/parse'
import type {
  Extensions,
  SerializeNode,
  TakeExtension
} from '@flex-development/mark/tree'

/**
 * Options for configuring an event compiler.
 */
interface Options {
  /**
   * An extension, collection of extensions, or extension factory.
   *
   * @see {@linkcode Extensions}
   */
  extensions?: Extensions | null | undefined

  /**
   * Finalize the compilation context.
   *
   * @see {@linkcode FinalizeContext}
   */
  finalizeContext?: FinalizeContext | null | undefined

  /**
   * The point before the first character in the content.
   *
   * @see {@linkcode Point}
   *
   * @default
   *  { column: 1, line: 1, offset: 0 }
   */
  from?: Point | null | undefined

  /**
   * Serialize a node.
   *
   * By default, `undefined` is preserved,
   * and nodes are converted to strings with {@linkcode String}.
   *
   * @see {@linkcode SerializeNode}
   *
   * @default String
   */
  serializeNode?: SerializeNode | null | undefined

  /**
   * Merge additional extension fields into the compiler configuration.
   *
   * @see {@linkcode TakeExtension}
   */
  takeExtension?: TakeExtension | null | undefined
}

export type { Options as default }
