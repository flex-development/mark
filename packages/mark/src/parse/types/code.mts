/**
 * @file Type Aliases - Code
 * @module mark/parse/types/Code
 */

import type { CodePoint } from '@flex-development/mark/parse'

/**
 * A character code, with `null` denoting end of stream (eos).
 *
 * This often the same as what [`String#codePointAt`][codepointat] yields,
 * but meaning is added to other values as well.
 * Negative integers can be used to represent line endings and tabs.
 *
 * [codepointat]: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/String/codePointAt
 *
 * @see {@linkcode CodePoint}
 */
type Code = CodePoint | null

export type { Code as default }
