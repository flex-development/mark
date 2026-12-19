/**
 * @file Type Aliases - CompileValue
 * @module mark/compile/types/CompileValue
 */

import type { CompileValueMap } from '@flex-development/mark/compile'

/**
 * Union of registered event compilation values, excluding `undefined`,
 * or `never` if no values are registered.
 *
 * Event compilation values are intermediate values entered and exited during
 * compilation.
 *
 * To register custom values, augment {@linkcode CompileValueMap}.\
 * They will be added to this union automatically.
 */
type CompileValue = Exclude<CompileValueMap[keyof CompileValueMap], undefined>

export type { CompileValue as default }
