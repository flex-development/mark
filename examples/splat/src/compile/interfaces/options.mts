/**
 * @file Interfaces - Options
 * @module examples/splat/compile/interfaces/Options
 */

import type { List } from '@flex-development/mark/core'
import type {
  ContentType,
  Point,
  PreprocessOptions
} from '@flex-development/mark/parse'
import type {
  CreateExtensions,
  Extension
} from '@flex-development/mark/tree'
import type * as parse from '@flex-development/splat/parse'

/**
 * Tree creation options.
 *
 * @see {@linkcode PreprocessOptions}
 * @see {@linkcode parse.Options}
 *
 * @extends {PreprocessOptions}
 * @extends {parse.Options}
 */
interface Options extends PreprocessOptions, parse.Options {
  /**
   * The content type of the parser to create.
   *
   * @see {@linkcode ContentType}
   *
   * @default constants.contentTypePattern
   */
  contentType?: ContentType | null | undefined

  /**
   * The list of AST extensions to apply.
   *
   * Extensions are mainly used to change how token types are turned into nodes.
   *
   * @see {@linkcode CreateExtensions}
   * @see {@linkcode Extension}
   * @see {@linkcode List}
   */
  extensions?:
    | CreateExtensions
    | List<Extension | List<Extension>>
    | null
    | undefined

  /**
   * The point before the first character in the content.
   *
   * Node positions will be relative to this point.
   *
   * @see {@linkcode Point}
   *
   * @default
   *  { column: 1, line: 1, offset: 0 }
   *
   * @override
   */
  from?: Point | null | undefined
}

export type { Options as default }
