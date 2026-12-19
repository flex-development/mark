/**
 * @file Interfaces - EffectorsMap
 * @module mark/parse/interfaces/EffectorsMap
 */

import type { Effectors, Effects } from '@flex-development/mark/parse'

/**
 * Registry of tokenization effectors.
 *
 * When this registry is empty, {@linkcode Effectors} resolves to
 * {@linkcode Effects}.\
 * Otherwise, it resolves to a union of the registered effector types.
 *
 * This interface can be augmented to register custom effectors.\
 * Libraries extending `mark` must register their effects.
 *
 * @example
 *  declare module '@flex-development/mark/parse' {
 *    interface EffectorsMap {
 *      docmark: docmark.Effects
 *    }
 *  }
 */
interface EffectorsMap {}

export type { EffectorsMap as default }
