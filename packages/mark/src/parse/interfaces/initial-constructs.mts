/**
 * @file Interfaces - InitialConstructs
 * @module mark/parse/interfaces/InitialConstructs
 */

import type {
  ContentType,
  ContentTypeMap,
  InitialConstruct,
  InitialContent
} from '@flex-development/mark/parse'

/**
 * Registry of initial constructs.
 *
 * Each registered {@linkcode ContentType}
 * has a corresponding {@linkcode InitialConstruct}.
 *
 * To register custom content types, augment {@linkcode ContentTypeMap}.\
 * Their corresponding initial constructs will be added to this registry
 * automatically.
 *
 * This interface can be augmented to register custom initial constructs.
 *
 * @example
 *  declare module '@flex-development/mark/parse' {
 *    interface ContentTypeMap {
 *      comments: 'comments'
 *    }
 *
 *    interface InitialConstructs {
 *      language?: InitialConstruct
 *    }
 *  }
 *
 * @see {@linkcode InitialContent}
 *
 * @extends {InitialContent}
 */
interface InitialConstructs extends InitialContent {}

export type { InitialConstructs as default }
