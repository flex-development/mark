/**
 * @file Fixtures - veryLargeList
 * @module fixtures/veryLargeList
 */

import { constants } from '@flex-development/mark-util-symbol'

/**
 * A very large list.
 *
 * @type {number[]}
 */
export default Array.from({ length: constants.v8MaxSafeChunkSize }, (_, i) => i)
