/**
 * @file Interfaces - ContainerState
 * @module mark/parse/interfaces/ContainerState
 */

/**
 * State shared between the phases of container tokenization.
 *
 * This interface can be augmented to register custom fields.
 *
 * @example
 *  declare module '@flex-development/mark/parse' {
 *    interface ContainerState {
 *      initialBlankLine?: boolean | null | undefined
 *    }
 *  }
 */
interface ContainerState {}

export type { ContainerState as default }
