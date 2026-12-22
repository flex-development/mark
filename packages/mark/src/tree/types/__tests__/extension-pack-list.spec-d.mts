/**
 * @file Type Tests - ExtensionPackList
 * @module mark/tree/types/tests/unit-d/ExtensionPackList
 */

import type { List } from '@flex-development/mark/core'
import type { ExtensionPack } from '@flex-development/mark/tree'
import { describe, expectTypeOf, it } from 'vitest'
import type TestSubject from '../extension-pack-list.mts'

describe('unit-d:tree/types/ExtensionPackList', () => {
  it('should equal List<ExtensionPack>', () => {
    expectTypeOf<TestSubject>().toEqualTypeOf<List<ExtensionPack>>()
  })
})
