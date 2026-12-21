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
 * Maps {@linkcode codes.backslash} to the following constructs, in order:
 *
 * 1. {@linkcode nulEscape}
 * 2. {@linkcode hexEscape}
 * 3. {@linkcode unicodeEscape}
 * 4. {@linkcode characterEscape}
 *
 * Specific escape sequence constructs (e.g. `hexEscape`) take precedence over
 * `characterEscape`, the general character escape sequence construct.\
 * A trailing backslash without a following character code is not recognized as
 * an escape sequence.
 *
 * @see {@linkcode ConstructRecord}
 *
 * @const {ConstructRecord} escapes
 */
const escapes: ConstructRecord = {
  [codes.backslash]: [nulEscape, hexEscape, unicodeEscape, characterEscape]
}

export default escapes
