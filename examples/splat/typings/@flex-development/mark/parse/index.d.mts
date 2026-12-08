import type { Place } from '@flex-development/mark/parse'
import type { Options } from '@flex-development/splat/parse'

declare module '@flex-development/mark/parse' {
  interface ContainerState {
    /**
     * The place where bracket expression content ends.
     *
     * @internal
     *
     * @see {@linkcode Place}
     */
    setEnd?: Place | null | undefined
  }

  interface ConstructNameMap {
    bracketExpression: 'bracketExpression'
    bracketNegation: 'bracketNegation'
    characterClass: 'characterClass'
    collatingSymbol: 'collatingSymbol'
    equivalenceClass: 'equivalenceClass'
    patternNegation: 'patternNegation'
    rangeExpression: 'rangeExpression'
  }

  interface ContentTypeMap {
    literal: 'literal'
    pattern: 'pattern'
    set: 'set'
  }

  interface Token {
    /**
     * The value of the token.
     *
     * @internal
     */
    value?: string | null | undefined
  }

  interface TokenFields {
    /**
     * Whether an `asterisk` token represents a globstar.
     */
    globstar?: boolean | null | undefined

    /**
     * Whether an `asterisk` or `questionMark` token represents a wildcard.
     */
    wildcard?: boolean | null | undefined
  }

  interface TokenInfo {
    /**
     * Whether syntax is malformed.
     */
    malformed?: boolean | null | undefined
  }

  interface TokenTypeMap {
    asterisk: 'asterisk'
    bracketExpression: 'bracketExpression'
    bracketNegation: 'bracketNegation'
    characterClass: 'characterClass'
    characterClassValue: 'characterClassValue'
    characterEscape: 'characterEscape'
    characterEscapeValue: 'characterEscapeValue'
    chunkLiteral: 'chunkLiteral'
    chunkPattern: 'chunkPattern'
    chunkSet: 'chunkSet'
    collatingSymbol: 'collatingSymbol'
    collatingSymbolValue: 'collatingSymbolValue'
    controlCharacter: 'controlCharacter'
    data: 'data'
    digit: 'digit'
    eoc: 'eoc'
    equivalenceClass: 'equivalenceClass'
    equivalenceClassValue: 'equivalenceClassValue'
    escapeMarker: 'escapeMarker'
    hexEscape: 'hexEscape'
    hexEscapeValue: 'hexEscapeValue'
    letter: 'letter'
    lineEnding: 'lineEnding'
    nulEscape: 'nulEscape'
    nulEscapeValue: 'nulEscapeValue'
    patternNegation: 'patternNegation'
    punctuationMark: 'punctuationMark'
    questionMark: 'questionMark'
    rangeEnd: 'rangeEnd'
    rangeExpression: 'rangeExpression'
    rangeStart: 'rangeStart'
    segment: 'segment'
    separator: 'separator'
    unicodeEscape: 'unicodeEscape'
    unicodeEscapeValue: 'unicodeEscapeValue'
    whitespace: 'whitespace'
  }

  interface TokenizeContext extends Options {
    /**
     * When storing internal state, whether to create a copy
     * of the current `containerState`.\
     * By default, {@linkcode structuredClone} is used to make a deep copy.
     *
     * If `true`, mutations made to the `containerState` during speculative
     * checks will **not** be propagated after a restore.
     *
     * @internal
     */
    copyContainerState?: boolean | null | undefined
  }
}
