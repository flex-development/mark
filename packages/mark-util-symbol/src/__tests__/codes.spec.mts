/**
 * @file Unit Tests - codes
 * @module mark-util-symbol/tests/unit/codes
 */

import { describe, expect, it } from 'vitest'
import chars from '../chars.mts'
import testSubject from '../codes.mts'

describe('unit:codes', () => {
  expect.addSnapshotSerializer({
    /**
     * @this {void}
     *
     * @param {any} value
     *  The value to serialize
     * @return {string}
     *  The serialized value
     */
    serialize(this: void, value: any): string {
      return JSON.stringify(value, null, 2)
    },

    /**
     * @this {void}
     *
     * @param {unknown} value
     *  The value to check
     * @return {boolean}
     *  `true` if `value` is {@linkcode testSubject}, `false` otherwise
     */
    test(this: void, value: unknown): boolean {
      return value === testSubject
    }
  })

  it('should be character code dictionary', () => {
    expect(testSubject).to.have.keys(Object.keys(chars))
    expect(testSubject).toMatchSnapshot()
  })

  it('should map code points', () => {
    for (const [key, pt] of Object.entries(testSubject)) {
      if (pt !== null && pt >= 0) {
        expect(String.fromCodePoint(pt)).to.eq(chars[key as keyof typeof chars])
      }
    }
  })
})
