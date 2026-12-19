/**
 * @file Interfaces - ConstructPositionMap
 * @module mark/parse/interfaces/ConstructPositionMap
 */

/**
 * Registry of construct insertion positions.
 *
 * Positions determine where a construct is inserted relative to existing
 * constructs for the same character code when merging construct records.
 *
 * This interface can be augmented to register custom positions.\
 * Custom positions require corresponding merge logic to provide behavior
 * distinct from the built-in positions.
 *
 * @example
 *  declare module '@flex-development/mark/parse' {
 *    interface ConstructPositionMap {
 *      beforeAll: 'beforeAll'
 *    }
 *  }
 */
interface ConstructPositionMap {
  /**
   * Add the construct after existing constructs.
   */
  after: 'after'

  /**
   * Add the construct before existing constructs.
   */
  before: 'before'
}

export type { ConstructPositionMap as default }
