/**
 * @file Unit Tests - parse
 * @module examples/splat/parse/tests/unit/parse
 */

import { parse } from '@flex-development/splat/parse'
import { tt } from '@flex-development/splat/symbol'
import { describe, expect, it } from 'vitest'
import testSubject from '../parse.mts'

describe('unit:parse', () => {
  it.each<Parameters<typeof parse>>([
    [],
    [{ disable: [], posix: false }],
    [{ disable: new Set([tt.rangeExpression]), posix: false }],
    [{ from: { column: 1, line: 3, offset: 0 } }],
    [{ noglobstar: true }]
  ])('should return parse context (%#)', options => {
    expect(testSubject(options)).toMatchSnapshot()
  })
})
