/**
 * @file Unit Tests - push
 * @module mark-util-chunked/tests/unit/push
 */

import extremelyLargeList from '#fixtures/extremely-large-list'
import veryLargeList from '#fixtures/very-large-list'
import { chars } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../push.mts'

describe('unit:push', () => {
  it('should return `items` if `list` is empty', () => {
    // Arrange
    const items: unknown[] = [chars.digit0]
    const list: unknown[] = []

    // Act
    const result = testSubject(list, items)

    // Expect
    expect(result).to.eq(items).and.not.eq(list)
    expect(list).to.be.empty
  })

  it('should return `list` with new items inserted at the end', () => {
    // Arrange
    const items: unknown[] = [chars.digit2]
    const list: unknown[] = [chars.digit0, chars.digit1]

    // Act
    const result = testSubject(list, items)

    // Expect
    expect(result).to.eq(list).and.not.eq(items)
    expect(result).to.have.property('length', +chars.digit3)
    expect(result).to.eql([chars.digit0, chars.digit1, chars.digit2])
  })

  it.each<[length: number]>([
    [3],
    [veryLargeList.length],
    [extremelyLargeList.length * 2 + 1]
  ])('should support self-insertion (%#)', length => {
    // Arrange
    const list: number[] = Array.from({ length }, (_, index) => index)
    const expected: number[] = list.concat(list)

    // Act
    const result = testSubject(list, list)

    // Expect
    expect(result).to.eq(list).and.eql(expected)
  })
})
