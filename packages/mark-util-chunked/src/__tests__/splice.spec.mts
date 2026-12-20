/**
 * @file Unit Tests - splice
 * @module mark-util-chunked/tests/unit/splice
 */

import extremelyLargeList from '#fixtures/extremely-large-list'
import veryLargeList from '#fixtures/very-large-list'
import { chars, codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../splice.mts'

describe('unit:splice', () => {
  it.each<Parameters<typeof testSubject>>([
    [[chars.digit0, chars.digit1], 0, 2, null],
    [[chars.digit2, chars.digit3], -1, chars.digit2, null],
    [[chars.digit4], -2, chars.digit2, null],
    [[codes.eos, codes.eos], chars.digit0, 1, veryLargeList],
    [[codes.eos, codes.eos], 1, 0, veryLargeList],
    [[1, 2, 3], 1, 1],
    [[1, 2, 3], 1, 1, undefined],
    [[1, 2, 3], 1, 1, []],
    [[1, 2, 3], 1, 1, new Set([4, 5])],
    [[1, 2, 3], 1, -1, [4, 5]],
    [[1, 2, 3], 1, 1.5, [4, 5]],
    [[1, 2, 3], 1, Number.NaN, [4, 5]],
    [[1, 2, 3], 1, Infinity, [4, 5]],
    [[1, 2, 3], 10, 1, [4, 5]],
    [[1, 2, 3], -0.5, 1, [4, 5]],
    [[1, 2, 3], -1.5, 1, [4, 5]],
    [[1, 2, 3], Infinity, 1, [4, 5]],
    [[1, 2, 3], -Infinity, 1, [4, 5]],
    [[1, 2, 3], Number.NaN, 1, extremelyLargeList],
    [[1, 2, 3], -1.5, 1, extremelyLargeList],
    [[1, 2, 3], 1, 1, extremelyLargeList]
  ])('should behave like native splice (%#)', (
    list,
    start,
    remove,
    items
  ) => {
    // Arrange
    const expected: unknown[] = [...list]
    const removed: unknown[] = expected.splice(+start, +remove, ...items ?? [])

    // Act
    const result = testSubject(list, start, remove, items)

    // Expect
    expect(list).to.eql(expected)
    expect(result).to.be.an('array').and.eql(removed).and.not.eq(list)
  })

  it.each<[items: unknown[]]>([
    [[]],
    [veryLargeList]
  ])('should handle large removals (%#)', items => {
    // Arrange
    const list: number[] = Array.from({ length: 250_000 }, (_, index) => index)
    const expected: unknown[] = [...list]
    const removed: unknown[] = expected.splice(0, expected.length, ...items)

    // Act
    const result = testSubject<unknown>(list, 0, list.length, items)

    // Expect
    expect(list).to.eql(expected)
    expect(result).to.be.an('array').and.eql(removed).and.not.eq(list)
  })

  it.each<[length: number]>([
    [3],
    [veryLargeList.length],
    [extremelyLargeList.length]
  ])('should support self-insertion (%#)', length => {
    // Arrange
    const list: number[] = Array.from({ length }, (_, index) => index)
    const expected: number[] = [...list]
    const removed: number[] = expected.splice(1, 1, ...list)

    // Act
    const result = testSubject(list, 1, 1, list)

    // Expect
    expect(list).to.eql(expected)
    expect(result).to.be.an('array').and.eql(removed).and.not.eq(list)
  })
})
