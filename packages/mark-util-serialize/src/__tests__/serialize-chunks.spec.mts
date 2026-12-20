/**
 * @file Unit Tests - serializeChunks
 * @module mark-util-serialize/utils/tests/unit/serializeChunks
 */

import { chars, codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../serialize-chunks.mts'

describe('unit:utils/serializeChunks', () => {
  it.each<Parameters<typeof testSubject>>([
    [[]],
    [[codes.bos, codes.empty, codes.eos]],
    [[codes.carriageReturn]],
    [[codes.lineFeed]],
    [[codes.carriageReturnLineFeed]],
    [[codes.horizontalTab, codes.virtualSpace], true],
    [[codes.digit0, codes.digit3, codes.break, '13'], { breaks: chars.slash }],
    [[codes.lowercaseH, codes.break, codes.lowercaseI]],
    [['hello', codes.break, 'world'], { breaks: true }],
    [['hello', codes.horizontalTab, codes.virtualSpace, 'world']],
    [
      [[128075, 127998], Number.NaN, [128077, 127998], Number.NaN, codes.eos],
      {
        break: Number.isNaN,
        breaks: chars.carriageReturn
      }
    ]
  ])('should return serialized `chunks` (%#)', (chunks, options) => {
    expect(testSubject(chunks, options)).toMatchSnapshot()
  })
})
