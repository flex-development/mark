/**
 * @file tt
 * @module mark-util-symbol/tt
 */

/**
 * The shared token type dictionary.
 *
 * @enum {string}
 */
const tt = {
  characterEscape: 'characterEscape',
  characterEscapeValue: 'characterEscapeValue',
  eoc: 'eoc',
  escapeMarker: 'escapeMarker',
  hexEscape: 'hexEscape',
  hexEscapeValue: 'hexEscapeValue',
  nulEscape: 'nulEscape',
  nulEscapeValue: 'nulEscapeValue',
  unicodeEscape: 'unicodeEscape',
  unicodeEscapeValue: 'unicodeEscapeValue'
} as const

export default tt
