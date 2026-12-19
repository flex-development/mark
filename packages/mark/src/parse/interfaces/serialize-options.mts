/**
 * @file Interfaces - SerializeOptions
 * @module mark/parse/interfaces/SerializeOptions
 */

/**
 * Options for serializing chunks.
 */
interface SerializeOptions {
  /**
   * How to serialize stream break codes.
   *
   * - `false`: serialize to an empty string
   * - `true`: serialize to a space (` `)
   * - `null`: error on serialization attempt
   * - `string`: serialize to the specified string
   *
   * @default null
   */
  breaks?: boolean | string | null | undefined

  /**
   * Whether to expand tabs into spaces.
   */
  expandTabs?: boolean | null | undefined
}

export type { SerializeOptions as default }
