/**
 * @file Unit Tests - decode
 * @module mark-util-decode/tests/unit/decode
 */

import { chars, codes } from '@flex-development/mark-util-symbol'
import type { List } from '@flex-development/mark/core'
import type {
  Chunk,
  Encoding,
  FileLike,
  Value
} from '@flex-development/mark/parse'
import { describe, expect, it } from 'vitest'
import testSubject from '../decode.mts'

describe('unit:decode', () => {
  it.each<[chunk: Chunk]>([
    [chars.dot],
    [codes.dot],
    [codes.eos]
  ])('should return `chunk` (%#)', chunk => {
    expect(testSubject(chunk)).to.eq(chunk)
  })

  it.each<[
    chunks: (Chunk | FileLike | Value)[],
    encoding?: Encoding | null | undefined
  ]>([
    [[chars.empty, codes.lf, { value: Buffer.from(':+1:') }, codes.eos]],
    [[chars.lowercaseA, chars.lowercaseB, chars.lowercaseC]],
    [[codes.lowercaseA, codes.lowercaseB, codes.lowercaseC, codes.eos]],
    [[new Uint8Array([0x41, 0x00, 0x42, 0x00]), codes.eos], 'utf-16le']
  ])('should return decoded `chunks` (%#)', (chunks, encoding) => {
    // Act
    const result = testSubject(chunks, encoding)

    // Expect
    expect(result).to.eq(chunks)
    expect(result).toMatchSnapshot()
  })

  it.each<[
    chunks: List<Chunk | FileLike | Value>,
    encoding?: Encoding | null | undefined
  ]>([
    [[chars.lowercaseX, chars.lowercaseY, chars.lowercaseZ]],
    [[codes.lowercaseX, codes.lowercaseY, codes.lowercaseZ, codes.eos]],
    [new Set([Buffer.from('hello world'), chars.lf, chars.lf, codes.eos])]
  ])('should return new list from `chunks` (%#)', (chunks, encoding) => {
    // Arrange
    chunks = Object.freeze(chunks)

    // Act
    const result = testSubject(chunks, encoding)

    // Expect
    expect(result).to.not.eq(chunks)
    expect(result).toMatchSnapshot()
  })
})
