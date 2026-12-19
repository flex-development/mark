/**
 * @file Type Aliases - Effectors
 * @module mark/parse/types/Effectors
 */

import type { IfNever } from '@flex-development/mark/core'
import type { EffectorsMap, Effects } from '@flex-development/mark/parse'

/**
 * Union of registered tokenization effectors,
 * or {@linkcode Effects} if none are registered.
 *
 * To register custom effectors, augment {@linkcode EffectorsMap}.\
 * They will be added to this union automatically.
 */
type Effectors = IfNever<
  keyof EffectorsMap,
  Effects,
  EffectorsMap[keyof EffectorsMap]
>

export type { Effectors as default }
