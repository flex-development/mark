/**
 * @file Interfaces - EffectorsMap
 * @module mark/parse/interfaces/EffectorsMap
 */

/**
 * Registry of tokenization effectors.
 *
 * This interface can be augmented to register custom effects.\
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
