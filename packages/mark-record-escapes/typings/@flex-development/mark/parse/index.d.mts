import type {} from '@flex-development/mark/parse'

declare module '@flex-development/mark/parse' {
  interface TokenInfo {
    /**
     * Whether syntax is malformed.
     */
    malformed?: boolean | null | undefined
  }
}
