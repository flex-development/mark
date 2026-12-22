/**
 * @file E2E Tests - api
 * @module mark-compiler/tree/tests/e2e/api
 */

import * as testSubject from '@flex-development/mark-compiler/tree'
import { describe, expect, it } from 'vitest'

describe('e2e:mark-compiler/tree', () => {
  it('should expose public api', () => {
    expect(Object.keys(testSubject)).toMatchSnapshot()
  })
})
