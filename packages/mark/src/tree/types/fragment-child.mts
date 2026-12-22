/**
 * @file Type Aliases - FragmentChild
 * @module mark/tree/types/FragmentChild
 */

import type { Fragment, FragmentChildMap } from '@flex-development/mark/tree'

/**
 * Union of registered {@linkcode Fragment} child nodes,
 * or `never` if none are registered.
 *
 * To register custom child nodes, augment {@linkcode FragmentChildMap}.\
 * They will be added to this union automatically.
 */
type FragmentChild = FragmentChildMap[keyof FragmentChildMap]

export type { FragmentChild as default }
