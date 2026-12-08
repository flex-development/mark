/**
 * @file Integration Tests - pattern
 * @module examples/splat/parse/initialize/tests/integration/pattern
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

describe('integration:parse/initialize/pattern', () => {
  type Case = [path: string, ...Parameters<typeof parse>]

  let directory: string

  beforeAll(() => {
    directory = 'examples/splat/__fixtures__/pattern'
  })

  it('should handle empty content', () => {
    // Arrange
    const file: FileLike = read(pathe.join(directory, '../empty.txt'))
    const slice: Chunk[] = preprocess()(file, undefined, true)

    // Act
    const result = parse().pattern().write(slice)

    // Expect
    expect(result).to.have.property('length', 2)
    expect(result).to.each.have.nested.property('1.start')
    expect(result).to.each.have.nested.property('1.end')
    expect(result).to.each.have.nested.property('1.type', tt.eoc)
  })

  describe('bracket expressions', () => {
    it.each<Case>([
      ['basic/01.txt'],
      ['basic/02.txt'],
      ['basic/03.txt'],
      ['basic/04.txt'],
      ['basic/05.txt'],
      ['basic/06.txt'],
      ['basic/07.txt'],
      ['basic/08.txt'],
      ['basic/09.txt'],
      ['basic/10.txt'],
      ['basic/11.txt'],
      ['basic/malformed/01.txt'],
      ['basic/malformed/02.txt'],
      ['character-class/alnum.txt'],
      ['character-class/alpha.txt'],
      ['character-class/ascii.txt'],
      ['character-class/blank.txt'],
      ['character-class/cntrl.txt'],
      ['character-class/custom.txt'],
      ['character-class/digit.txt'],
      ['character-class/graph.txt'],
      ['character-class/lower.txt'],
      ['character-class/print.txt'],
      ['character-class/punct.txt'],
      ['character-class/space.txt'],
      ['character-class/upper.txt'],
      ['character-class/word.txt'],
      ['character-class/xdigit.txt'],
      ['character-class/malformed/alnum.txt'],
      ['character-class/malformed/alpha.txt'],
      ['character-class/malformed/unknown.txt'],
      ['collating-symbol/01.txt'],
      ['collating-symbol/02.txt'],
      ['collating-symbol/03.txt'],
      ['collating-symbol/04.txt'],
      ['collating-symbol/05.txt'],
      ['collating-symbol/malformed/01.txt'],
      ['collating-symbol/malformed/02.txt'],
      ['collating-symbol/malformed/03.txt'],
      ['equivalence-class/01.txt'],
      ['equivalence-class/02.txt'],
      ['equivalence-class/03.txt'],
      ['equivalence-class/04.txt'],
      ['equivalence-class/malformed/01.txt'],
      ['equivalence-class/malformed/02.txt'],
      ['equivalence-class/malformed/03.txt'],
      ['escapes/01.txt'],
      ['escapes/02.txt'],
      ['escapes/03.txt'],
      ['escapes/04.txt'],
      ['escapes/05.txt'],
      ['escapes/06.txt'],
      ['negated/01.txt'],
      ['negated/02.txt'],
      ['negated/03.txt'],
      ['negated/04.txt'],
      ['negated/05.txt'],
      ['negated/06.txt'],
      ['negated/07.txt'],
      ['negated/08.txt'],
      ['negated/09.txt'],
      ['negated/malformed/01.txt'],
      ['negated/malformed/02.txt'],
      ['ranges/01.txt'],
      ['ranges/02.txt'],
      ['ranges/03.txt'],
      ['ranges/04.txt'],
      ['ranges/05.txt'],
      ['ranges/06.txt'],
      ['ranges/07.txt'],
      ['ranges/08.txt'],
      ['ranges/09.txt'],
      ['ranges/10.txt'],
      ['ranges/11.txt'],
      ['ranges/malformed/01.txt'],
      ['ranges/malformed/02.txt'],
      ['ranges/malformed/03.txt'],
      ['ranges/malformed/04.txt']
    ])('should parse bracket expressions (%j)', (path, options) => {
      void test('bracket-expressions/' + path, options)
    })
  })

  describe('globstars', () => {
    it.each<Case>([
      ['01.txt'],
      ['02.txt']
    ])('should parse globstars (%j)', (path, options) => {
      void test('globstars/' + path, options)
    })
  })

  describe('literals', () => {
    it.each<Case>([
      ['01.txt'],
      ['02.txt'],
      ['03.txt'],
      ['04.txt'],
      ['05.txt'],
      ['06.txt'],
      ['07.txt']
    ])('should parse literals (%j)', (path, options) => {
      void test('literals/' + path, options)
    })
  })

  describe('segments', () => {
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
      ['12.txt'],
      ['13.txt'],
      ['14.txt'],
      ['15.txt'],
      ['16.txt'],
      ['17.txt'],
      ['18.txt'],
      ['19.txt'],
      ['20.txt'],
      ['21.txt'],
      ['22.txt']
    ])('should parse segments (%j)', (path, options) => {
      void test('segments/' + path, options)
    })
  })

  describe('wildcards', () => {
    it.each<Case>([
      ['asterisk/01.txt'],
      ['asterisk/02.txt'],
      ['asterisk/03.txt'],
      ['asterisk/04.txt'],
      ['asterisk/05.txt'],
      ['asterisk/06.txt'],
      ['asterisk/07.txt'],
      ['asterisk/08.txt'],
      ['asterisk/09.txt'],
      ['question-mark/01.txt'],
      ['question-mark/02.txt'],
      ['question-mark/03.txt'],
      ['question-mark/04.txt'],
      ['question-mark/05.txt'],
      ['question-mark/06.txt'],
      ['question-mark/07.txt']
    ])('should parse wildcards (%j)', (path, options) => {
      void test('wildcards/' + path, options)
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
    const result = parse(options).pattern().write(slice)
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
