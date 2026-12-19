/**
 * @file constants
 * @module mark-util-symbol/constants
 */

/**
 * The constant value dictionary.
 *
 * @enum {number | string}
 */
const constants = {
  addConstructAfter: 'after',
  addConstructBefore: 'before',
  extensionFieldDisable: 'disable',
  extensionFieldSettings: 'settings',
  numericBaseDecimal: 10,
  numericBaseHexadecimal: 0x10,
  tabSize: 2,
  v8MaxSafeChunkSize: 10_000
} as const

export default constants
