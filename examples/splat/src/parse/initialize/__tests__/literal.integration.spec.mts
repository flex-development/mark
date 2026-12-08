/**
 * @file Integration Tests - literal
 * @module examples/splat/parse/initialize/tests/integration/literal
 */

import snapshot from '#tests/utils/snapshot-events'
import { preprocess } from '@flex-development/mark-parser'
import { ev } from '@flex-development/mark-util-symbol'
import type { Chunk, FileLike } from '@flex-development/mark/parse'
import pathe from '@flex-development/pathe'
import { parse, type Options } from '@flex-development/splat/parse'
import { tt } from '@flex-development/splat/symbol'
import { readSync as read } from 'to-vfile'
import { beforeAll, describe, expect, it } from 'vitest'

describe('integration:parse/initialize/literal', () => {
  type Case = [path: string, ...Parameters<typeof parse>]

  let directory: string

  beforeAll(() => {
    directory = 'examples/splat/__fixtures__/literal'
  })

  it('should handle empty content', () => {
    // Arrange
    const file: FileLike = read(pathe.join(directory, '../empty.txt'))
    const slice: Chunk[] = preprocess()(file, undefined, true)

    // Act
    const result = parse().literal().write(slice)

    // Expect
    expect(result).to.have.property('length', 2)
    expect(result).to.each.have.nested.property('1.start')
    expect(result).to.each.have.nested.property('1.end')
    expect(result).to.each.have.nested.property('1.type', tt.eoc)
  })

  describe('control characters', () => {
    it.each<Case>([
      ['01.txt'],
      ['02.txt']
    ])('should parse control characters (%j)', (path, options) => {
      void test('control/' + path, options)
    })
  })

  describe('digits', () => {
    it.each<Case>([
      ['01.txt'],
      ['02.txt']
    ])('should parse digits (%j)', (path, options) => {
      void test('digits/' + path, options)
    })
  })

  describe('eol', () => {
    it.each<Case>([
      ['01.txt']
    ])('should parse line endings (%j)', (path, options) => {
      void test('eol/' + path, options)
    })
  })

  describe('escapes', () => {
    it.each<Case>([
      ['01.txt'],
      ['02.txt'],
      ['03.txt'],
      ['04.txt'],
      ['05.txt'],
      ['06.txt'],
      ['malformed/01.txt'],
      ['malformed/02.txt'],
      ['malformed/03.txt'],
      ['malformed/04.txt'],
      ['malformed/05.txt']
    ])('should parse escape sequences (%j)', (path, options) => {
      void test('escapes/' + path, options)
    })
  })

  describe('letters', () => {
    it.each<Case>([
      ['01.txt'],
      ['02.txt'],
      ['03.txt']
    ])('should parse letters (%j)', (path, options) => {
      void test('letters/' + path, options)
    })
  })

  describe('punctuation', () => {
    it.each<Case>([
      ['01.txt'],
      ['02.txt'],
      ['03.txt'],
      ['04.txt'],
      ['05.txt'],
      ['06.txt'],
      ['07.txt']
    ])('should parse punctuation marks (%j)', (path, options) => {
      void test('punctuation/' + path, options)
    })
  })

  describe('uncategorized', () => {
    it.each<Case>([
      ['01.txt'],
      ['02.txt'],
      ['03.txt'],
      ['04.txt'],
      ['05.txt'],
      ['06.txt'],
      ['07.txt'],
      ['08.txt'],
      ['09.txt'],
      ['10.txt']
    ])('should parse uncategorized characters (%j)', (path, options) => {
      void test('uncategorized/' + path, options)
    })
  })

  describe('whitespace', () => {
    it.each<Case>([
      ['01.txt'],
      ['02.txt'],
      ['03.txt'],
      ['04.txt'],
      ['05.txt']
    ])('should parse whitespaces (%j)', (path, options) => {
      void test('whitespace/' + path, options)
    })
  })

  /**
   * @this {void}
   *
   * @param {string} path
   *  The relative path to the fixture file
   * @param {Options | null | undefined} [options]
   *  The parse options
   * @return {undefined}
   */
  function test(
    this: void,
    path: string,
    options?: Options | null | undefined
  ): undefined {
    // Arrange
    const file: FileLike = read(pathe.join(directory, path))
    const slice: Chunk[] = preprocess()(file, undefined, true)

    // Act
    const result = parse(options).literal().write(slice)
    const beforeLast = result.at(-2)
    const last = result.at(-1)

    // Expect
    expect(result).to.have.property('length').be.at.least(2)
    expect(result).to.each.have.nested.property('1.start')
    expect(result).to.each.have.nested.property('1.end')
    expect(beforeLast).to.be.an('array')
    expect(beforeLast).to.have.property('0', ev.enter)
    expect(beforeLast).to.have.nested.property('1.type', tt.eoc)
    expect(last).to.be.an('array').but.not.eq(beforeLast)
    expect(last).to.have.property('0', ev.exit)
    expect(last).to.have.property('1', beforeLast![1])
    expect(snapshot(result)).toMatchSnapshot()

    return void path
  }
})
