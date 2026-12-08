/**
 * @file Unit Tests - preprocess
 * @module mark-parser/tests/unit/preprocess
 */

import { decode } from '@flex-development/mark-util-decode'
import { chars, codes } from '@flex-development/mark-util-symbol'
import type {
  Code,
  Encoding,
  FileLike,
  Grapheme,
  PreprocessOptions,
  Preprocessor,
  Value
} from '@flex-development/mark/parse'
import { describe, expect, it, vi } from 'vitest'
import testSubject from '../preprocess.mts'

vi.mock('@flex-development/mark-util-decode', async og => {
  const module: { decode: typeof decode } = await og()
  return { decode: vi.fn(module.decode).mockName('decode') }
})

describe('unit:preprocess', () => {
  it('should return preprocessor', () => {
    // Act
    const subject: Preprocessor = testSubject()

    // Expect
    expect(subject).to.be.a('function').with.property('name', 'preprocessor')
  })

  describe('preprocessor', () => {
    describe('codes', () => {
      it.each<[
        value: Code,
        end?: boolean | null | undefined,
        options?: PreprocessOptions | null | undefined
      ]>([
        [codes.eos],
        [codes.empty],
        [codes.break],
        [codes.eos, true],
        [codes.break, true],
        [codes.empty, true],
        [codes.empty, undefined, { allowEmptyChunk: true }],
        [codes.empty, true, { allowEmptyChunk: true }]
      ])('should return chunk list (%#)', (value, end, options) => {
        void test(value, undefined, end, options)
      })
    })

    describe('graphemes', () => {
      it.each<[value: Grapheme, end?: boolean | null | undefined]>([
        [[128075, 127998]],
        [[128077, 127998], true]
      ])('should return chunk list (%#)', (value, end) => {
        void test(value, undefined, end)
      })
    })

    describe('files', () => {
      it.each<[
        value: FileLike,
        end?: boolean | null | undefined,
        options?: PreprocessOptions | null | undefined
      ]>([
        [{ value: Buffer.from(chars.nul) }, true],
        [{ value: chars.nul }, true, { nul: false }],
        [{ value: chars.bom }, true, { ignoreBOM: true }],
        [{ value: chars.ls }, false, { eol: code => code === codes.ls }],
        [{ value: Buffer.from(`${chars.bom}hello 👋🏾${chars.ht}world 🌎`) }]
      ])('should return chunk list (%#)', (value, end, options) => {
        void test(value, 'utf8', end, options)
      })
    })

    describe('values', () => {
      it.each<[
        value: Value,
        end?: boolean | null | undefined,
        options?: PreprocessOptions | null | undefined
      ]>([
        [chars.empty],
        [chars.empty, true, { allowEmptyChunk: true }],
        [chars.lf + chars.cr, true],
        [chars.cr + chars.lowercaseH],
        [chars.cr + chars.lf + chars.lowercaseA + chars.lowercaseB],
        [Buffer.from(`👋🏾hello${chars.ht}world🌎`), null, { tabSize: 4 }],
        [Buffer.from('--debug=true --pizza-type meat --small')]
      ])('should return chunk list (%#)', (value, end, options) => {
        void test(value, 'utf8', end, options)
      })
    })

    /**
     * @this {void}
     *
     * @param {Code | FileLike | Grapheme | Value | undefined} value
     *  The code, file, grapheme, or value to preprocess
     * @param {Encoding | null | undefined} [encoding]
     *  The character encoding to use when `value`
     *  or its contents is {@linkcode Uint8Array}
     * @param {boolean | null | undefined} [end]
     *  Whether the end of stream has been reached
     * @param {PreprocessOptions | null | undefined} [options]
     *  The options for creating the preprocessor
     * @return {undefined}
     */
    function test(
      this: void,
      value: Code | FileLike | Grapheme | Value | undefined,
      encoding?: Encoding | null | undefined,
      end?: boolean | null | undefined,
      options?: PreprocessOptions | null | undefined
    ): undefined {
      // Arrange
      const subject: Preprocessor = testSubject(options)

      // Act
      const result = subject(value, encoding, end)

      // Expect
      expect(result).to.be.an('array')

      // Expect (conditional, end)
      if (end) expect(result.at(-1)).to.eq(codes.eos)

      // Expect (conditional, decode)
      if (
        typeof value === 'string' ||
        value && typeof value === 'object' && !Array.isArray(value)
      ) {
        expect(decode).toHaveBeenCalledExactlyOnceWith(value, encoding)
      }

      // Expect (snapshot)
      return void expect(result).toMatchSnapshot()
    }
  })
})
