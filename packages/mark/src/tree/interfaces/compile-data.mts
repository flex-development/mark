/**
 * @file Interfaces - CompileData
 * @module mark/tree/interfaces/CompileData
 */

import type * as compile from '@flex-development/mark/compile'

/**
 * Registry of data tracked during compilation.
 *
 * This interface can be augmented to register custom data.
 *
 * @example
 *  declare module '@flex-development/mark/tree' {
 *    interface CompileData {
 *      flowCodeInside?: boolean | null | undefined
 *    }
 *  }
 *
 * @see {@linkcode compile.CompileData}
 *
 * @extends {compile.CompileData}
 */
interface CompileData extends compile.CompileData {}

export type { CompileData as default }
