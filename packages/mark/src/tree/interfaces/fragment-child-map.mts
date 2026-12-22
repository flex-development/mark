/**
 * @file Interfaces - FragmentChildMap
 * @module mark/tree/interfaces/FragmentChildMap
 */

import type { Fragment } from '@flex-development/mark/tree'

/**
 * Registry of {@linkcode Fragment} child nodes.
 *
 * This interface can be augmented to register custom child nodes.
 *
 * @example
 *  declare module '@flex-development/mark/tree' {
 *    interface FragmentChildMap {
 *      mdast: mdast.PhrasingContent
 *    }
 *  }
 */
interface FragmentChildMap {}

export type { FragmentChildMap as default }
