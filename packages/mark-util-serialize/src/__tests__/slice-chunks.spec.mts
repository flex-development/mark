/**
 * @file Unit Tests - sliceChunks
 * @module mark-util-serialize/utils/tests/unit/sliceChunks
 */

import { codes } from '@flex-development/mark-util-symbol'
import type { Place, Position } from '@flex-development/mark/parse'
import { beforeAll, describe, expect, it } from 'vitest'
import testSubject from '../slice-chunks.mts'

describe('unit:utils/sliceChunks', () => {
  type Case = Parameters<typeof testSubject>

  let now: Place

  beforeAll(() => {
    now = {
      _bufferIndex: -1,
      _graphIndex: -1,
      _index: 0,
      column: 1,
      line: 1,
      offset: 0
    }
  })

  it('should return empty slice given empty `chunks` list', () => {
    // Arrange
    const range: Position = { end: now, start: now }

    // Act + Expect
    expect(testSubject([], range)).to.be.an('array').and.empty
  })

  describe('codes', () => {
    it.each<Case>([
      [
        [codes.digit1, codes.lineFeed, codes.digit3, codes.eos],
        {
          end: {
            _bufferIndex: -1,
            _graphIndex: -1,
            _index: 3,
            column: 2,
            line: 2,
            offset: 3
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: -1,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          }
        }
      ],
      [
        [codes.eos],
        {
          end: {
            _bufferIndex: -1,
            _graphIndex: -1,
            _index: 1,
            column: 1,
            line: 1,
            offset: 0
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: -1,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          }
        }
      ]
    ])('should return slice of chunks spanning `range` (%#)', (
      chunks,
      range
    ) => {
      expect(testSubject(chunks, range)).toMatchSnapshot()
    })
  })

  describe('graphemes', () => {
    it.each<Case>([
      [
        [[128075, 127998]], // 👋🏾
        {
          end: {
            _bufferIndex: -1,
            _graphIndex: 0,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: 0,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          }
        }
      ],
      [
        [[128077, 127998]], // 👍🏾
        {
          end: {
            _bufferIndex: -1,
            _graphIndex: 1,
            _index: 0,
            column: 2,
            line: 1,
            offset: 2
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: 0,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          }
        }
      ],
      [
        [[128075, 127998], [128077, 127998], codes.eos], // 👋🏾👍🏾
        {
          end: {
            _bufferIndex: -1,
            _graphIndex: 0,
            _index: 1,
            column: 3,
            line: 1,
            offset: 4
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: 0,
            _index: 1,
            column: 3,
            line: 1,
            offset: 4
          }
        }
      ],
      [
        [[128075, 127998], '🚀', [128077, 127998], codes.eos], // 👋🏾🚀👍🏾
        {
          end: {
            _bufferIndex: -1,
            _graphIndex: 1,
            _index: 2,
            column: 5,
            line: 1,
            offset: 8
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: 1,
            _index: 0,
            column: 2,
            line: 1,
            offset: 2
          }
        }
      ],
      [
        [[128075, 127998], codes.lineFeed, [128077, 127998]], // 👋🏾\n👍🏾
        {
          end: {
            _bufferIndex: -1,
            _graphIndex: -1,
            _index: 3,
            column: 3,
            line: 2,
            offset: 9
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: 0,
            _index: 2,
            column: 1,
            line: 2,
            offset: 5
          }
        }
      ],
      [
        [[128105, 127997, 8205, 129309, 8205, 128104, 127998]], // 👩🏽‍🤝‍👨🏾
        {
          end: {
            _bufferIndex: -1,
            _graphIndex: 3,
            _index: 0,
            column: 4,
            line: 1,
            offset: 5
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: 2,
            _index: 0,
            column: 3,
            line: 1,
            offset: 4
          }
        }
      ],
      [
        [[128076, 127998]], // 👌🏾
        {
          end: {
            _bufferIndex: -1,
            _graphIndex: 0,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: -1,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          }
        }
      ],
      [
        [[128076, 127998]], // 👌🏾
        {
          end: {
            _bufferIndex: -1,
            _graphIndex: -1,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: 0,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          }
        }
      ]
    ])('should return slice of chunks spanning `range` (%#)', (
      chunks,
      range
    ) => {
      expect(testSubject(chunks, range)).toMatchSnapshot()
    })
  })

  describe('mixed', () => {
    it.each<Case>([
      [
        [codes.lineFeed, [128077, 127998], codes.eos], // \n👍🏾
        {
          end: {
            _bufferIndex: -1,
            _graphIndex: 1,
            _index: 1,
            column: 2,
            line: 2,
            offset: 3
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: -1,
            _index: 1,
            column: 1,
            line: 2,
            offset: 1
          }
        }
      ],
      [
        [codes.lineFeed, 'ab', codes.eos],
        {
          end: {
            _bufferIndex: 1,
            _graphIndex: -1,
            _index: 1,
            column: 2,
            line: 2,
            offset: 2
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: -1,
            _index: 1,
            column: 1,
            line: 2,
            offset: 1
          }
        }
      ],
      [
        ['ab', codes.lineFeed, 'cd', codes.eos],
        {
          end: {
            _bufferIndex: 1,
            _graphIndex: -1,
            _index: 2,
            column: 2,
            line: 2,
            offset: 4
          },
          start: {
            _bufferIndex: 1,
            _graphIndex: -1,
            _index: 0,
            column: 2,
            line: 1,
            offset: 1
          }
        }
      ]
    ])('should return slice of chunks spanning `range` (%#)', (
      chunks,
      range
    ) => {
      expect(testSubject(chunks, range)).toMatchSnapshot()
    })
  })

  describe('strings', () => {
    it.each<Case>([
      [
        ['ab'],
        {
          end: {
            _bufferIndex: 0,
            _graphIndex: -1,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          },
          start: {
            _bufferIndex: -1,
            _graphIndex: -1,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          }
        }
      ],
      [
        ['ab'],
        {
          end: {
            _bufferIndex: -1,
            _graphIndex: -1,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          },
          start: {
            _bufferIndex: 0,
            _graphIndex: -1,
            _index: 0,
            column: 1,
            line: 1,
            offset: 0
          }
        }
      ],
      [
        ['h😀i'],
        {
          end: {
            _bufferIndex: 3,
            _graphIndex: -1,
            _index: 0,
            column: 3,
            line: 1,
            offset: 3
          },
          start: {
            _bufferIndex: 1,
            _graphIndex: -1,
            _index: 0,
            column: 2,
            line: 1,
            offset: 1
          }
        }
      ]
    ])('should return slice of chunks spanning `range` (%#)', (
      chunks,
      range
    ) => {
      expect(testSubject(chunks, range)).toMatchSnapshot()
    })
  })
})
