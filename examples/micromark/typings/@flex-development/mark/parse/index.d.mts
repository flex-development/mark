import type {
  ConstructRecord,
  ContentType,
  Context,
  Line,
  Marker,
  TokenType
} from '@flex-development/mark/parse'

declare module '@flex-development/mark/parse' {
  interface ContainerState {
    /**
     * Whether to close the current flow (or container).
     */
    _closeFlow?: boolean | undefined

    /**
     * Whether there are further blank lines, used by lists.
     */
    furtherBlankLines?: boolean | undefined

    /**
     * Whether the first line is blank, used by lists.
     */
    initialBlankLine?: boolean | undefined

    /**
     * The current marker, used by lists.
     *
     * @see {@linkcode Marker}
     */
    marker?: Marker | undefined

    /**
     * Whether the current block quote is open.
     */
    open?: boolean | undefined

    /**
     * The current size, used by lists.
     */
    size?: number | undefined

    /**
     * The current token type, used by lists.
     *
     * @see {@linkcode TokenType}
     */
    type?: TokenType | undefined
  }

  interface ContentTypeMap {
    content: 'content'
    document: 'document'
    flow: 'flow'
    string: 'string'
    text: 'text'
  }

  interface Extension {
    contentInitial?: ConstructRecord | undefined
    flowInitial?: ConstructRecord | undefined
  }

  interface ParseContext {
    /**
     * The list of defined markdown identifiers.
     */
    defined: string[]

    /**
     * At the `document` level, a record where each key is a line number, and
     * each value is a boolean indicating if the line is lazy (as opposed to the
     * line before it).
     *
     * For example:
     *
     * ```markdown
     * > a
     * b
     * ```
     *
     * L1 is not lazy, but L2 is.
     *
     * @see {@linkcode Line}
     */
    lazy: { [line: Line]: boolean }
  }

  interface TokenFields {
    /**
     * Whether a link opening is balanced balanced:
     * it’s not a link opening, but has a balanced closing.
     */
    _balanced?: boolean | undefined

    /**
     * Whether an attention sequence is a closer.
     *
     * Depending on the character before sequences (`**`), the sequence can
     * open, close, both, or none.
     */
    _close?: boolean | undefined

    /**
     * Whether the token represents a `document`-level container.
     */
    _container?: boolean | undefined

    /**
     * When {@linkcode contentType} is `string` or `text`, whether trailing
     * whitespace is sensitive and allowed.\
     * Normally, trailing spaces and tabs are dropped.
     */
    _contentTypeTextTrailing?: boolean | undefined

    /**
     * Whether a link opening cannot be used because links are incorrect.
     */
    _inactive?: boolean | undefined

    /**
     * When parsing GFM task lists, whether a token is in the first content of a
     * list item construct.
     */
    _isInFirstContentOfListItem?: boolean | undefined

    /**
     * When parsing lists, whether a list is loose or not.
     */
    _loose?: boolean | undefined

    /**
     * Whether an attention sequence is an opener.
     *
     * Depending on the character before sequences (`**`), the sequence can
     * open, close, both, or none.
     */
    _open?: boolean | undefined

    /**
     * The connected tokenizer used when dealing with linked tokens.
     *
     * @see {@linkcode TokenizeContext}
     */
    _tokenizer?: Context | undefined

    /**
     * Declare the token as having content of a certain type.
     *
     * @see {@linkcode ContentType}
     */
    contentType?: ContentType | undefined

    /**
     * The next token in a list of linked tokens.
     *
     * @see {@linkcode Token}
     */
    next?: Token | undefined

    /**
     * The previous token in a list of linked tokens.
     *
     * @see {@linkcode Token}
     */
    previous?: Token | undefined
  }

  interface TokenTypeMap {
    attentionSequence: 'attentionSequence' // todo: remove.
    atxHeading: 'atxHeading'
    atxHeadingSequence: 'atxHeadingSequence'
    atxHeadingText: 'atxHeadingText'
    autolink: 'autolink'
    autolinkEmail: 'autolinkEmail'
    autolinkMarker: 'autolinkMarker'
    autolinkProtocol: 'autolinkProtocol'
    blockQuote: 'blockQuote'
    blockQuoteMarker: 'blockQuoteMarker'
    blockQuotePrefix: 'blockQuotePrefix'
    blockQuotePrefixWhitespace: 'blockQuotePrefixWhitespace'
    characterEscape: 'characterEscape'
    characterEscapeValue: 'characterEscapeValue'
    characterReference: 'characterReference'
    characterReferenceMarker: 'characterReferenceMarker'
    characterReferenceMarkerHexadecimal: 'characterReferenceMarkerHexadecimal'
    characterReferenceMarkerNumeric: 'characterReferenceMarkerNumeric'
    characterReferenceValue: 'characterReferenceValue'
    chunkContent: 'chunkContent'
    chunkDocument: 'chunkDocument'
    chunkFlow: 'chunkFlow'
    chunkString: 'chunkString'
    chunkText: 'chunkText'
    codeFenced: 'codeFenced'
    codeFencedFence: 'codeFencedFence'
    codeFencedFenceInfo: 'codeFencedFenceInfo'
    codeFencedFenceMeta: 'codeFencedFenceMeta'
    codeFencedFenceSequence: 'codeFencedFenceSequence'
    codeFlowValue: 'codeFlowValue'
    codeIndented: 'codeIndented'
    codeText: 'codeText'
    codeTextData: 'codeTextData'
    codeTextPadding: 'codeTextPadding'
    codeTextSequence: 'codeTextSequence'
    content: 'content'
    data: 'data'
    definition: 'definition'
    definitionDestination: 'definitionDestination'
    definitionDestinationLiteral: 'definitionDestinationLiteral'
    definitionDestinationLiteralMarker: 'definitionDestinationLiteralMarker'
    definitionDestinationRaw: 'definitionDestinationRaw'
    definitionDestinationString: 'definitionDestinationString'
    definitionLabel: 'definitionLabel'
    definitionLabelMarker: 'definitionLabelMarker'
    definitionLabelString: 'definitionLabelString'
    definitionMarker: 'definitionMarker'
    definitionTitle: 'definitionTitle'
    definitionTitleMarker: 'definitionTitleMarker'
    definitionTitleString: 'definitionTitleString'
    emphasis: 'emphasis'
    emphasisSequence: 'emphasisSequence'
    emphasisText: 'emphasisText'
    escapeMarker: 'escapeMarker'
    hardBreakEscape: 'hardBreakEscape'
    hardBreakTrailing: 'hardBreakTrailing'
    htmlFlow: 'htmlFlow'
    htmlFlowData: 'htmlFlowData'
    htmlText: 'htmlText'
    htmlTextData: 'htmlTextData'
    image: 'image'
    label: 'label'
    labelEnd: 'labelEnd'
    labelImage: 'labelImage'
    labelImageMarker: 'labelImageMarker'
    labelLink: 'labelLink'
    labelMarker: 'labelMarker'
    labelText: 'labelText'
    lineEnding: 'lineEnding'
    lineEndingBlank: 'lineEndingBlank'
    linePrefix: 'linePrefix'
    lineSuffix: 'lineSuffix'
    link: 'link'
    listItem: 'listItem'
    listItemIndent: 'listItemIndent'
    listItemMarker: 'listItemMarker'
    listItemPrefix: 'listItemPrefix'
    listItemPrefixWhitespace: 'listItemPrefixWhitespace'
    listItemValue: 'listItemValue'
    listOrdered: 'listOrdered'
    listUnordered: 'listUnordered'
    paragraph: 'paragraph'
    reference: 'reference'
    referenceMarker: 'referenceMarker'
    referenceString: 'referenceString'
    resource: 'resource'
    resourceDestination: 'resourceDestination'
    resourceDestinationLiteral: 'resourceDestinationLiteral'
    resourceDestinationLiteralMarker: 'resourceDestinationLiteralMarker'
    resourceDestinationRaw: 'resourceDestinationRaw'
    resourceDestinationString: 'resourceDestinationString'
    resourceMarker: 'resourceMarker'
    resourceTitle: 'resourceTitle'
    resourceTitleMarker: 'resourceTitleMarker'
    resourceTitleString: 'resourceTitleString'
    setextHeading: 'setextHeading'
    setextHeadingLine: 'setextHeadingLine'
    setextHeadingLineSequence: 'setextHeadingLineSequence'
    setextHeadingText: 'setextHeadingText'
    space: 'space' // todo: remove.
    strong: 'strong'
    strongSequence: 'strongSequence'
    strongText: 'strongText'
    thematicBreak: 'thematicBreak'
    thematicBreakSequence: 'thematicBreakSequence'
    whitespace: 'whitespace'
  }

  interface TokenizeContext {
    /**
     * Whether concrete markdown was detected.
     *
     * Concrete constructs cannot be interrupted by other constructs.
     *
     * @internal
     */
    concrete?: boolean | null | undefined
  }

  interface Token {
    /**
     * The string value of the token.
     *
     * @internal
     */
    value?: string | null | undefined
  }
}
