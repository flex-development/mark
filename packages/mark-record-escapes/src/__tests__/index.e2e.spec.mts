/**
 * @file E2E Tests - api
 * @module mark-record-escapes/tests/e2e/api
 */

import * as testSubject from '@flex-development/mark-record-escapes'
import { describe, expect, it } from 'vitest'

describe('e2e:mark-record-escapes', () => {
  it('should expose public api', () => {
    expect(Object.keys(testSubject)).toMatchSnapshot()
  })
})
