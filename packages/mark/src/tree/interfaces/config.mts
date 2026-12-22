/**
 * @file Interfaces - Config
 * @module mark/tree/interfaces/Config
 */

import type { Event, TokenType } from '@flex-development/mark/parse'
import type {
  Extension,
  Handle,
  Handles,
  Postprocess,
  Preprocess,
  Transform,
  Tree
} from '@flex-development/mark/tree'

/**
 * The normalized event compilation configuration.
 *
 * This interface can be augmented to register custom fields.
 *
 * @example
 *  declare module '@flex-development/mark/tree' {
 *    interface Extension {
 *      canContainEols?: Node['type'][] | null | undefined
 *    }
 *
 *    interface Extension {
 *      canContainEols: Node['type'][]
 *    }
 *  }
 *
 * @extends {Extension}
 */
interface Config extends Extension {
  /**
   * The list of listeners to call after an {@linkcode enter} handler.
   *
   * @see {@linkcode Handle}
   *
   * @override
   */
  afterEnter: Handle[]

  /**
   * The list of listeners to call after an {@linkcode exit} handler.
   *
   * @see {@linkcode Handle}
   *
   * @override
   */
  afterExit: Handle[]

  /**
   * The list of listeners to call before an {@linkcode enter} handler.
   *
   * @see {@linkcode Handle}
   *
   * @override
   */
  beforeEnter: Handle[]

  /**
   * The list of listeners to call before an {@linkcode exit} handler.
   *
   * @see {@linkcode Handle}
   *
   * @override
   */
  beforeExit: Handle[]

  /**
   * Record, where each key is a {@linkcode TokenType}
   * and each value is the {@linkcode Handle} to call when entering a token.
   *
   * @see {@linkcode Handles}
   *
   * @override
   */
  enter: Handles

  /**
   * Record, where each key is a {@linkcode TokenType}
   * and each value is the {@linkcode Handle} to call when exiting a token.
   *
   * @see {@linkcode Handles}
   *
   * @override
   */
  exit: Handles

  /**
   * The list of hooks to call after handling {@linkcode Event}s,
   * but before {@linkcode transforms} are applied.
   *
   * @see {@linkcode Postprocess}
   *
   * @override
   */
  postprocess: Postprocess[]

  /**
   * The list of hooks to call before handling {@linkcode Event}s.
   *
   * @see {@linkcode Preprocess}
   *
   * @override
   */
  preprocess: Preprocess[]

  /**
   * The list of transforms to apply to the syntax {@linkcode Tree}.
   *
   * @see {@linkcode Transform}
   *
   * @override
   */
  transforms: Transform[]
}

export type { Config as default }
