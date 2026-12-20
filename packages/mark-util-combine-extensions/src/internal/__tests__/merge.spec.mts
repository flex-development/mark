/**
 * @file Unit Tests - merge
 * @module mark-util-combine-extensions/internal/tests/unit/merge
 */

import type { Extension } from '@flex-development/mark/parse'
import { describe, expect, it } from 'vitest'
import testSubject from '../merge.mts'

describe('unit:internal/merge', () => {
  it('should not mutate nested fields when merging', () => {
    // Arrange
    const defaults: Extension = { settings: { indentation: { size: 2 } } }
    const overrides: Extension = { settings: { indentation: { size: 4 } } }

    // Act
    const result: Extension = testSubject({}, defaults, overrides)

    // Expect
    expect(defaults.settings).to.eql({ indentation: { size: 2 } })
    expect(result.settings).to.eql(overrides.settings)
    expect(result.settings).not.to.eq(defaults.settings)
    expect(result.settings).not.to.eq(overrides.settings)
  })

  it('should replace merged nested target objects', () => {
    // Arrange
    const indentation: Record<'size', number> = { size: 2 }
    const target: Extension = { settings: { indentation } }
    const source: Extension = { settings: { indentation: { size: 4 } } }

    // Act
    const result = testSubject<typeof target>(target, source)

    // Expect
    expect(result).to.eq(target)
    expect(indentation).to.have.property('size', 2)
    expect(result.settings).to.eql({ indentation: { size: 4 } })
    expect(result.settings).to.have.property('indentation').not.eq(indentation)
  })

  it.each<Parameters<typeof testSubject>>([
    [{}, null, { null: [] }],
    [
      {
        documentationOnly: true
      },
      {
        documentationOnly: undefined
      }
    ],
    [
      {
        settings: {
          jsdoc: {
            structuredTags: {
              next: {
                required: ['type']
              },
              rejects: {
                required: ['type']
              },
              see: {
                name: 'namepath-referencing',
                required: ['name']
              }
            }
          }
        }
      },
      {
        settings: {
          jsdoc: {
            structuredTags: {
              category: {
                name: 'namepath-referencing',
                required: ['name'],
                type: false
              },
              const: {
                name: 'namepath-defining',
                required: ['name']
              },
              enum: {
                name: 'namepath-defining',
                required: ['name', 'type']
              },
              experimental: {
                name: false,
                type: false
              },
              extends: {
                name: 'namepath-defining',
                required: ['type']
              },
              implements: {
                name: 'namepath-defining',
                required: ['type']
              },
              member: {
                name: 'namepath-defining',
                required: ['name', 'type']
              },
              next: {
                name: 'namepath-defining',
                required: ['type']
              },
              packageManager: {
                name: 'text',
                required: ['name']
              },
              param: {
                name: 'namepath-defining',
                required: ['name', 'type']
              },
              return: {
                name: 'namepath-defining',
                required: ['type']
              },
              throws: {
                name: 'namepath-defining',
                required: ['type']
              },
              type: {
                name: 'namepath-defining',
                required: ['type']
              },
              var: {
                name: 'namepath-defining',
                required: ['name']
              },
              yield: {
                name: 'namepath-defining',
                required: ['type']
              }
            }
          }
        }
      }
    ]
  ])('should return merged and mutated object (%#)', (target, ...sources) => {
    // Act
    const result = testSubject(target, ...sources)

    // Expect
    expect(result).to.eq(target)
    expect(result).toMatchSnapshot()
  })

  it.each<Parameters<typeof testSubject>>([
    [null, {}]
  ])('should return new merged object (%#)', (target, ...sources) => {
    // Act
    const result = testSubject(target, ...sources)

    // Expect
    expect(result).not.to.eq(target).and.not.to.eql(target)
    expect(result).toMatchSnapshot()
  })
})
