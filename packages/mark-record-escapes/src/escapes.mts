/**
 * @file escapes
 * @module mark-record-escapes/escapes
 */

import { codes } from '@flex-development/mark-util-symbol'
import type { ConstructRecord } from '@flex-development/mark/parse'
import {
  characterEscape,
  hexEscape,
  nulEscape,
  unicodeEscape
} from './constructs/index.mts'

/**
 * The escape sequence construct record.
 *
 * @const {ConstructRecord} escapes
 */
const escapes: ConstructRecord = {
  [codes.backslash]: [nulEscape, hexEscape, unicodeEscape, characterEscape]
}

export default escapes
