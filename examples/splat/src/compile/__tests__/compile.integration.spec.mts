/**
 * @file Integration Tests - compile
 * @module examples/splat/compile/tests/integration/compile
 */

import type { ContentType, FileLike } from '@flex-development/mark/parse'
import pathe from '@flex-development/pathe'
import { compile, type Options } from '@flex-development/splat/compile'
import { constants } from '@flex-development/splat/symbol'
import { inspectNoColor } from '@flex-development/unist-util-inspect'
import { readSync as read } from 'to-vfile'
import { size } from 'unist-util-size'
import {
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  type TestContext
} from 'vitest'

describe('integration:compile', () => {
  type Case = [path: string, options?: Options | null | undefined]

  let directory: string
  let empty: string

  beforeAll(() => {
    directory = 'examples/splat/__fixtures__'
    empty = '../empty.txt'
  })

  beforeEach((context: TestContext): void => {
    context.expect.addSnapshotSerializer({
      /**
       * Serialize a value.
       *
       * @this {void}
       *
       * @param {unknown} value
       *  The value to serialize
       * @return {string}
       *  The serialized `value`
       */
      print(this: void, value: unknown): string {
        return inspectNoColor(value)
      },

      /**
       * Check whether a value should be serialized.
       *
       * @this {void}
       *
       * @param {unknown} value
       *  The value to serialize
       * @return {boolean}
       *  Whether the value should be serialized
       */
      test(this: void, value: unknown): boolean {
        return void value, true
      }
    })
  })

  it('should handle no content', () => {
    // Arrange
    const file: FileLike = read(pathe.join(directory, 'empty.txt'))

    // Act + Expect
    expect(size(compile(file, 'utf8'))).to.eq(0)
  })

  describe(constants.contentTypeLiteral, () => {
    it('should handle empty content', () => {
      void test(constants.contentTypeLiteral, empty)
    })

    it.each<Case>([
      ['control/01.txt'],
      ['control/02.txt'],
      ['digits/01.txt'],
      ['digits/02.txt'],
      ['eol/01.txt'],
      ['escapes/01.txt'],
      ['escapes/02.txt'],
      ['escapes/03.txt'],
      ['escapes/04.txt'],
      ['escapes/05.txt'],
      ['escapes/06.txt'],
      ['escapes/malformed/01.txt'],
      ['escapes/malformed/02.txt'],
      ['escapes/malformed/03.txt'],
      ['escapes/malformed/04.txt'],
      ['escapes/malformed/05.txt'],
      ['letters/01.txt'],
      ['letters/02.txt'],
      ['letters/03.txt'],
      ['punctuation/01.txt'],
      ['punctuation/02.txt'],
      ['punctuation/03.txt'],
      ['punctuation/04.txt'],
      ['punctuation/05.txt'],
      ['punctuation/06.txt'],
      ['punctuation/07.txt'],
      ['uncategorized/01.txt'],
      ['uncategorized/02.txt'],
      ['uncategorized/03.txt'],
      ['uncategorized/04.txt'],
      ['uncategorized/05.txt'],
      ['uncategorized/06.txt'],
      ['uncategorized/07.txt'],
      ['uncategorized/08.txt'],
      ['uncategorized/09.txt'],
      ['uncategorized/10.txt'],
      ['whitespace/01.txt'],
      ['whitespace/02.txt'],
      ['whitespace/03.txt'],
      ['whitespace/04.txt'],
      ['whitespace/05.txt']
    ])('should parse literal content (%j)', (path, options) => {
      void test(constants.contentTypeLiteral, path, options)
    })
  })

  describe(constants.contentTypePattern, () => {
    it('should handle empty content', () => {
      void test(constants.contentTypePattern, empty)
    })

    it.each<Case>([
      ['bracket-expressions/basic/01.txt'],
      ['bracket-expressions/basic/02.txt'],
      ['bracket-expressions/basic/03.txt'],
      ['bracket-expressions/basic/04.txt'],
      ['bracket-expressions/basic/05.txt'],
      ['bracket-expressions/basic/06.txt'],
      ['bracket-expressions/basic/07.txt'],
      ['bracket-expressions/basic/08.txt'],
      ['bracket-expressions/basic/09.txt'],
      ['bracket-expressions/basic/10.txt'],
      ['bracket-expressions/basic/11.txt'],
      ['bracket-expressions/basic/malformed/01.txt'],
      ['bracket-expressions/basic/malformed/02.txt'],
      ['bracket-expressions/character-class/alnum.txt'],
      ['bracket-expressions/character-class/alpha.txt'],
      ['bracket-expressions/character-class/ascii.txt'],
      ['bracket-expressions/character-class/blank.txt'],
      ['bracket-expressions/character-class/cntrl.txt'],
      ['bracket-expressions/character-class/custom.txt'],
      ['bracket-expressions/character-class/digit.txt'],
      ['bracket-expressions/character-class/graph.txt'],
      ['bracket-expressions/character-class/lower.txt'],
      ['bracket-expressions/character-class/print.txt'],
      ['bracket-expressions/character-class/punct.txt'],
      ['bracket-expressions/character-class/space.txt'],
      ['bracket-expressions/character-class/upper.txt'],
      ['bracket-expressions/character-class/word.txt'],
      ['bracket-expressions/character-class/xdigit.txt'],
      ['bracket-expressions/character-class/malformed/alnum.txt'],
      ['bracket-expressions/character-class/malformed/alpha.txt'],
      ['bracket-expressions/character-class/malformed/unknown.txt'],
      ['bracket-expressions/collating-symbol/01.txt'],
      ['bracket-expressions/collating-symbol/02.txt'],
      ['bracket-expressions/collating-symbol/03.txt'],
      ['bracket-expressions/collating-symbol/04.txt'],
      ['bracket-expressions/collating-symbol/05.txt'],
      ['bracket-expressions/collating-symbol/malformed/01.txt'],
      ['bracket-expressions/collating-symbol/malformed/02.txt'],
      ['bracket-expressions/collating-symbol/malformed/03.txt'],
      ['bracket-expressions/equivalence-class/01.txt'],
      ['bracket-expressions/equivalence-class/02.txt'],
      ['bracket-expressions/equivalence-class/03.txt'],
      ['bracket-expressions/equivalence-class/04.txt'],
      ['bracket-expressions/equivalence-class/malformed/01.txt'],
      ['bracket-expressions/equivalence-class/malformed/02.txt'],
      ['bracket-expressions/equivalence-class/malformed/03.txt'],
      ['bracket-expressions/escapes/01.txt'],
      ['bracket-expressions/escapes/02.txt'],
      ['bracket-expressions/escapes/03.txt'],
      ['bracket-expressions/escapes/04.txt'],
      ['bracket-expressions/escapes/05.txt'],
      ['bracket-expressions/escapes/06.txt'],
      ['bracket-expressions/negated/01.txt'],
      ['bracket-expressions/negated/02.txt'],
      ['bracket-expressions/negated/03.txt'],
      ['bracket-expressions/negated/04.txt'],
      ['bracket-expressions/negated/05.txt'],
      ['bracket-expressions/negated/06.txt'],
      ['bracket-expressions/negated/07.txt'],
      ['bracket-expressions/negated/08.txt'],
      ['bracket-expressions/negated/09.txt'],
      ['bracket-expressions/negated/malformed/01.txt'],
      ['bracket-expressions/negated/malformed/02.txt'],
      ['bracket-expressions/ranges/01.txt'],
      ['bracket-expressions/ranges/02.txt'],
      ['bracket-expressions/ranges/03.txt'],
      ['bracket-expressions/ranges/04.txt'],
      ['bracket-expressions/ranges/05.txt'],
      ['bracket-expressions/ranges/06.txt'],
      ['bracket-expressions/ranges/07.txt'],
      ['bracket-expressions/ranges/08.txt'],
      ['bracket-expressions/ranges/09.txt'],
      ['bracket-expressions/ranges/10.txt'],
      ['bracket-expressions/ranges/11.txt'],
      ['bracket-expressions/ranges/malformed/01.txt'],
      ['bracket-expressions/ranges/malformed/02.txt'],
      ['bracket-expressions/ranges/malformed/03.txt'],
      ['bracket-expressions/ranges/malformed/04.txt'],
      ['globstars/01.txt'],
      ['globstars/02.txt'],
      ['literals/01.txt'],
      ['literals/02.txt'],
      ['literals/03.txt'],
      ['literals/04.txt'],
      ['literals/05.txt'],
      ['literals/06.txt'],
      ['literals/07.txt'],
      ['segments/01.txt'],
      ['segments/02.txt'],
      ['segments/03.txt'],
      ['segments/04.txt'],
      ['segments/05.txt'],
      ['segments/06.txt'],
      ['segments/07.txt'],
      ['segments/08.txt'],
      ['segments/09.txt'],
      ['segments/10.txt'],
      ['segments/11.txt'],
      ['segments/12.txt'],
      ['segments/13.txt'],
      ['segments/14.txt'],
      ['segments/15.txt'],
      ['segments/16.txt'],
      ['segments/17.txt'],
      ['segments/18.txt'],
      ['segments/19.txt'],
      ['segments/20.txt'],
      ['segments/21.txt'],
      ['segments/22.txt'],
      ['wildcards/asterisk/01.txt'],
      ['wildcards/asterisk/02.txt'],
      ['wildcards/asterisk/03.txt'],
      ['wildcards/asterisk/04.txt'],
      ['wildcards/asterisk/05.txt'],
      ['wildcards/asterisk/06.txt'],
      ['wildcards/asterisk/07.txt'],
      ['wildcards/asterisk/08.txt'],
      ['wildcards/asterisk/09.txt'],
      ['wildcards/question-mark/01.txt'],
      ['wildcards/question-mark/02.txt'],
      ['wildcards/question-mark/03.txt'],
      ['wildcards/question-mark/04.txt'],
      ['wildcards/question-mark/05.txt'],
      ['wildcards/question-mark/06.txt'],
      ['wildcards/question-mark/07.txt']
    ])('should parse pattern content (%j)', (path, options) => {
      void test(constants.contentTypePattern, path, options)
    })
  })

  describe(constants.contentTypeSet, () => {
    it('should handle empty content', () => {
      void test(constants.contentTypeSet, empty)
    })

    it.each<Case>([
      ['all/01.txt'],
      ['all/02.txt'],
      ['all/03.txt'],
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
      ['ranges/character-escape/01.txt'],
      ['ranges/control-character/01.txt'],
      ['ranges/data/01.txt'],
      ['ranges/data/02.txt'],
      ['ranges/digit/01.txt'],
      ['ranges/hex-escape/01.txt'],
      ['ranges/letter/01.txt'],
      ['ranges/letter/02.txt'],
      ['ranges/line-ending/01.txt'],
      ['ranges/malformed/01.txt'],
      ['ranges/negated/01.txt'],
      ['ranges/nul-escape/01.txt'],
      ['ranges/punctuation-mark/01.txt'],
      ['ranges/punctuation-mark/02.txt'],
      ['ranges/unicode-escape/01.txt'],
      ['ranges/whitespace/01.txt'],
      ['ranges/whitespace/02.txt'],
      ['unstructured/01.txt'],
      ['unstructured/02.txt'],
      ['unstructured/03.txt'],
      ['unstructured/04.txt'],
      ['unstructured/05.txt'],
      ['unstructured/06.txt'],
      ['unstructured/07.txt'],
      ['unstructured/08.txt'],
      ['unstructured/09.txt'],
      ['unstructured/10.txt'],
      ['unstructured/11.txt'],
      ['unstructured/12.txt']
    ])('should parse bracket expression content (%j)', (path, options) => {
      void test(constants.contentTypeSet, path, options)
    })
  })

  /**
   * @this {void}
   *
   * @param {ContentType} contentType
   *  The parser to create (and fixture directory name)
   * @param {string} path
   *  The relative path to the fixture file
   * @param {Options | null | undefined} [options]
   *  The compile options
   * @return {void}
   */
  function test(
    this: void,
    contentType: ContentType,
    path: string,
    options?: Options | null | undefined
  ): undefined {
    // Arrange
    const file: FileLike = read(pathe.join(directory, contentType, path))

    // Setup
    if (contentType !== constants.contentTypePattern) {
      options ??= {}
      options.contentType = contentType
    }

    // Act + Expect (empty)
    if (path === empty) {
      return void expect(size(compile(file, 'utf8', options))).to.eq(0)
    }

    // Act
    const result = compile(file, options)

    // Expect
    expect(size(result)).to.be.gte(1)
    expect(result).toMatchSnapshot()

    return void path
  }
})
