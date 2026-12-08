/**
 * @file Unit Tests - isGrapheme
 * @module mark-util-character/lib/tests/unit/isGrapheme
 */

import { codes } from '@flex-development/mark-util-symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../is-grapheme.mts'

describe('unit:lib/isGrapheme', () => {
  it.each<Parameters<typeof testSubject>>([
    [codes.eos],
    [['🚀'.codePointAt(0)]],
    [[codes.virtualSpace, codes.maxCodePoint]]
  ])('should return `false` if `value` is not a grapheme (%j)', value => {
    expect(testSubject(value)).to.be.false
  })

  it.each<Parameters<typeof testSubject>>([
    [[128077, 127998]], // 👍🏾
    [[128105, 127997, 8205, 129309, 8205, 128104, 127998]] // 👩🏽‍🤝‍👨🏾
  ])('should return `true` if `value` is a valid grapheme (%j)', value => {
    expect(testSubject(value)).to.be.true
  })
})
