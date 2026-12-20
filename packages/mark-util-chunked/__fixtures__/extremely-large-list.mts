/**
 * @file Fixtures - extremelyLargeList
 * @module fixtures/extremelyLargeList
 */

import veryLargeList from '#fixtures/very-large-list'

/**
 * An extremely large list.
 *
 * The list requires multiple insertion batches.
 *
 * @type {number[]}
 */
export default Array.from({ length: veryLargeList.length * 2 + 1 }, (_, i) => i)
