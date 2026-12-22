/**
 * @file Interfaces - Extension
 * @module mark/tree/interfaces/Extension
 */

import type { List } from '@flex-development/mark/core'
import type { Event, TokenType } from '@flex-development/mark/parse'
import type {
  Handle,
  Handles,
  Postprocess,
  Preprocess,
  Transform,
  Tree
} from '@flex-development/mark/tree'

/**
 * An event compilation extension.
 *
 * Compilation extensions define event handlers, listeners, processing hooks,
 * and transforms that customize compilation behavior.
 *
 * This interface can be augmented to register custom fields.
 *
 * @example
 *  declare module '@flex-development/mark/tree' {
 *    interface Extension {
 *      canContainEols?: Node['type'][] | null | undefined
 *    }
 *  }
 */
interface Extension {
  /**
   * The listener, or listeners, to call after an {@linkcode enter} handler.
   *
   * @see {@linkcode Handle}
   * @see {@linkcode List}
   */
  afterEnter?: Handle | List<Handle> | null | undefined

  /**
   * The listener, or listeners, to call after an {@linkcode exit} handler.
   *
   * @see {@linkcode Handle}
   * @see {@linkcode List}
   */
  afterExit?: Handle | List<Handle> | null | undefined

  /**
   * The listener, or listeners, to call before an {@linkcode enter} handler.
   *
   * @see {@linkcode Handle}
   * @see {@linkcode List}
   */
  beforeEnter?: Handle | List<Handle> | null | undefined

  /**
   * The listener, or listeners, to call before an {@linkcode exit} handler.
   *
   * @see {@linkcode Handle}
   * @see {@linkcode List}
   */
  beforeExit?: Handle | List<Handle> | null | undefined

  /**
   * Record, where each key is a {@linkcode TokenType}
   * and each value is the {@linkcode Handle} to call when entering a token.
   *
   * @see {@linkcode Handles}
   */
  enter?: Handles | null | undefined

  /**
   * Record, where each key is a {@linkcode TokenType}
   * and each value is the {@linkcode Handle} to call when exiting a token.
   *
   * @see {@linkcode Handles}
   */
  exit?: Handles | null | undefined

  /**
   * The hook, or hooks, to call after handling {@linkcode Event}s,
   * but before {@linkcode transforms} are applied.
   *
   * @see {@linkcode List}
   * @see {@linkcode Postprocess}
   */
  postprocess?: Postprocess | List<Postprocess> | null | undefined

  /**
   * The hook, or hooks, to call before handling {@linkcode Event}s.
   *
   * @see {@linkcode List}
   * @see {@linkcode Preprocess}
   */
  preprocess?: Preprocess | List<Preprocess> | null | undefined

  /**
   * The transform, or transforms, to apply to the syntax {@linkcode Tree}.
   *
   * @see {@linkcode List}
   * @see {@linkcode Transform}
   *
   * @override
   */
  transforms?: List<Transform> | Transform | null | undefined
}

export type { Extension as default }
