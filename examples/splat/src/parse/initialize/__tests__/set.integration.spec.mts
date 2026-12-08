/**
 * @file Integration Tests - set
 * @module examples/splat/parse/initialize/tests/integration/set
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

describe('integration:parse/initialize/set', () => {
  type Case = [path: string, ...Parameters<typeof parse>]

  let directory: string

  beforeAll(() => {
    directory = 'examples/splat/__fixtures__/set'
  })

  it('should handle empty content', () => {
    // Arrange
    const file: FileLike = read(pathe.join(directory, '../empty.txt'))
    const slice: Chunk[] = preprocess()(file, undefined, true)

    // Act
    const result = parse().set().write(slice)

    // Expect
    expect(result).to.have.property('length', 2)
    expect(result).to.each.have.nested.property('1.start')
    expect(result).to.each.have.nested.property('1.end')
    expect(result).to.each.have.nested.property('1.type', tt.eoc)
  })

  describe('all', () => {
    it.each<Case>([
      ['01.txt'],
      ['02.txt'],
      ['03.txt']
    ])('should parse all bracket expression content (%j)', (path, options) => {
      void test('all/' + path, options)
    })
  })

  describe('character classes', () => {
    it.each<Case>([
      ['alnum.txt'],
      ['alpha.txt'],
      ['unknown.txt']
    ])('should fail malformed character classes (%j)', (path, options) => {
      void test('character-class/malformed/' + path, options)
    })

    it.each<Case>([
      ['alnum.txt'],
      ['alpha.txt'],
      ['ascii.txt'],
      ['blank.txt'],
      ['cntrl.txt'],
      ['custom.txt'],
      ['digit.txt'],
      ['graph.txt'],
      ['lower.txt'],
      ['print.txt'],
      ['punct.txt'],
      ['space.txt'],
      ['upper.txt'],
      ['word.txt'],
      ['xdigit.txt']
    ])('should parse character classes (%j)', (path, options) => {
      void test('character-class/' + path, options)
    })
  })

  describe('collating symbols', () => {
    it.each<Case>([
      ['01.txt'],
      ['02.txt'],
      ['03.txt']
    ])('should fail malformed collating symbols (%j)', (path, options) => {
      void test('collating-symbol/malformed/' + path, options)
    })

    it.each<Case>([
      ['01.txt'],
      ['02.txt'],
      ['03.txt'],
      ['04.txt'],
      ['05.txt']
    ])('should parse collating symbols (%j)', (path, options) => {
      void test('collating-symbol/' + path, options)
    })
  })

  describe('equivalence classes', () => {
    it.each<Case>([
      ['01.txt'],
      ['02.txt'],
      ['03.txt']
    ])('should fail malformed equivalence classes (%j)', (path, options) => {
      void test('equivalence-class/malformed/' + path, options)
    })

    it.each<Case>([
      ['01.txt'],
      ['02.txt'],
      ['03.txt'],
      ['04.txt']
    ])('should parse equivalence classes (%j)', (path, options) => {
      void test('equivalence-class/' + path, options)
    })
  })

  describe('ranges', () => {
    it.each<Case>([
      ['digit/01.txt'],
      ['letter/01.txt']
    ])('should handle disabled range expressions (%j)', path => {
      void test('ranges/' + path, { disable: [tt.rangeExpression] })
    })

    it.each<Case>([
      ['01.txt']
    ])('should fail malformed range expressions (%j)', (path, options) => {
      void test('ranges/malformed/' + path, options)
    })

    it.each<Case>([
      ['character-escape/01.txt'],
      ['control-character/01.txt'],
      ['data/01.txt'],
      ['data/02.txt'],
      ['digit/01.txt'],
      ['hex-escape/01.txt'],
      ['letter/01.txt'],
      ['letter/02.txt'],
      ['line-ending/01.txt'],
      ['negated/01.txt'],
      ['nul-escape/01.txt'],
      ['punctuation-mark/01.txt'],
      ['punctuation-mark/02.txt'],
      ['unicode-escape/01.txt'],
      ['whitespace/01.txt'],
      ['whitespace/02.txt']
    ])('should parse range expressions (%j)', (path, options) => {
      void test('ranges/' + path, options)
    })
  })

  describe('unstructured', () => {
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
      ['10.txt'],
      ['11.txt'],
      ['12.txt']
    ])('should parse unstructured content (%j)', (path, options) => {
      void test('unstructured/' + path, options)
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
    const result = parse(options).set().write(slice)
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
