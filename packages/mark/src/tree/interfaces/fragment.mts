/**
 * @file Interfaces - Fragment
 * @module mark/tree/interfaces/Fragment
 */

import type { FragmentChild } from '@flex-development/mark/tree'
import type unist from 'unist'

/**
 * A temporary parent node for grouping nodes during compilation.
 *
 * Fragments can be used to capture output when buffering.
 *
 * @see {@linkcode unist.Parent}
 *
 * @extends {unist.Parent}
 */
interface Fragment extends unist.Parent {
  /**
   * The list of children.
   *
   * @see {@linkcode FragmentChild}
   *
   * @override
   */
  children: FragmentChild[]

  /**
   * The node type.
   *
   * @override
   */
  type: 'fragment'
}

export type { Fragment as default }
