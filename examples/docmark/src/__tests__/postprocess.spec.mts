/**
 * @file Unit Tests - postprocess
 * @module examples/docmark/tests/unit/postprocess
 */

import type { Event } from '@flex-development/docmark-util-types'
import * as micromark from '@flex-development/micromark/parse'
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import testSubject from '../postprocess.mts'

vi.mock('@flex-development/micromark/parse', async og => {
  const module: typeof micromark = await og()
  return { postprocess: vi.fn(module.postprocess).mockName('postprocess') }
})

describe('unit:postprocess', () => {
  let events: Event[]
  let result: Event[]

  beforeAll(() => {
    events = []
  })

  beforeEach(() => {
    result = testSubject(events)
  })

  it('should return `events`', () => {
    expect(result).to.eq(events)
  })

  it('should tokenize embedded content', () => {
    expect(micromark.postprocess).toHaveBeenCalledExactlyOnceWith(events)
  })
})
