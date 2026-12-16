import type * as docmark from '@flex-development/docmark-util-types'
import type {} from '@flex-development/mark/parse'

declare module '@flex-development/mark/parse' {
  interface ContextMap {
    docmark: docmark.TokenizeContext
  }

  interface EffectorsMap {
    docmark: docmark.Effects
  }

  interface TokenFields {
    _trailing?: boolean | undefined
  }
}
