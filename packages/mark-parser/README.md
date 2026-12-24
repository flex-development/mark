# mark-parser

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark-parser%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark-parser.svg)](https://npmjs.com/package/@flex-development/mark-parser)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark-parser.svg)](https://www.npmcharts.com/compare/@flex-development/mark-parser?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark-parser?cache)](https://bundlephobia.com/package/@flex-development/mark-parser)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark-parser)](https://packagephobia.now.sh/result?p=@flex-development/mark-parser)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mark-parser)](https://bundlephobia.com/package/@flex-development/mark-parser)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

finite state machine tokenizer for [`mark`][mark]

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`createTokenizer(initialize[, options])`][api-create-tokenizer]
  - [`initialize([constructs[, data]])`][api-initialize]
  - [`preprocess([options])`][api-preprocess]
- [Types](#types)
  - [`CreateInitial`][types-create-initial]
  - [`FinalizeContext`][types-finalize-context]
  - [`Info`][types-info]
  - [`Initialize`][types-initialize]
  - [`Options`][types-options]
  - [`Restore`][types-restore]
  - [`Store`][types-store]
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package provides a finite state machine tokenizer, a preprocessor,
and a factory for initial constructs.

Constructs define how the tokenizer consumes character codes and produces tokens.\
Each token has concrete positional information and can carry additional fields.\
The tokenizer emits `enter` and `exit` events and calls construct resolvers to process the resulting event stream.

Syntax extensions can configure the constructs used by the tokenizer.\
Tokenizers can also create child tokenizers to process embedded content.

## When should I use this?

Use this package when implementing a parser whose grammar can be expressed as state machines.

Preprocess text, bytes, or a file-like object into chunks, or supply your own chunk stream directly.\
The tokenizer is grammar-agnostic; it does not choose a language or produce an abstract syntax tree for you.

Developers familiar with [`micromark`][micromark] will find the construct, state, and event model familiar.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/mark-parser
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { createTokenizer, preprocess } from 'https://esm.sh/@flex-development/mark-parser'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { createTokenizer, preprocess } from 'https://esm.sh/@flex-development/mark-parser'
</script>
```

## Use

Define a construct that captures runs of ASCII decimal digits:

```ts
import {
  createTokenizer,
  initialize,
  preprocess
} from '@flex-development/mark-parser'
import { asciiDigit } from '@flex-development/mark-util-character'
import { ev } from '@flex-development/mark-util-symbol'
import type {
  Code,
  Construct,
  Effects,
  Event,
  State,
  TokenizeContext
} from '@flex-development/mark/parse'

declare module '@flex-development/mark/parse' {
  interface TokenTypeMap {
    number: 'number'
  }
}

/**
 * The decimal digit sequence construct.
 *
 * @const {Construct} number
 */
const number: Construct = {
  /**
   * Tokenize a decimal digit sequence.
   *
   * @this {TokenizeContext}
   *
   * @param {Effects} effects
   *  The context object used to transition the state machine
   * @param {State} ok
   *  The successful tokenization state
   * @param {State} nok
   *  The failed tokenization state
   * @return {State}
   *  The initial state
   */
  tokenize(
    this: TokenizeContext,
    effects: Effects,
    ok: State,
    nok: State
  ): State {
    return start

    /**
     * Start the digit sequence.
     *
     * @this {void}
     *
     * @param {Code} code
     *  The current character code
     * @return {State | undefined}
     *  The next state
     */
    function start(this: void, code: Code): State | undefined {
      // cannot start a digit sequence.
      if (!asciiDigit(code)) return nok(code)

      // enter the digit sequence.
      effects.enter('number')
      return inside(code)
    }

    /**
     * Capture the digits.
     *
     * @this {void}
     *
     * @param {Code} code
     *  The current character code
     * @return {State | undefined}
     *  The next state
     */
    function inside(this: void, code: Code): State | undefined {
      if (asciiDigit(code)) {
        effects.consume(code)
        return inside
      }

      // finish the digit sequence.
      effects.exit('number')
      return ok(code)
    }
  }
}

/**
 * The tokenization context.
 *
 * @const {TokenizeContext} context
 */
const context: TokenizeContext = createTokenizer(initialize(number))

/**
 * The list of events.
 *
 * @const {Event[]} events
 */
const events: Event[] = context.write(preprocess()('x 12\n34', undefined, true))

/**
 * The captured digit sequences.
 *
 * @const {string[]} values
 */
const values: string[] = events
  .filter(([event]) => event === ev.exit)
  .map(([, token, self]) => self.sliceSerialize(token))

// values: ['12', '34']
```

The initializer tries the digit sequence construct at each position
and consumes unmatched character codes without producing events for them.\
A successful construct returns control to the initializer.

The preprocessor's third argument signals end of stream.\
The tokenizer returns the resolved event list when it receives the end-of-stream code.

## API

This package exports the identifiers [`createTokenizer`][api-create-tokenizer], [`initialize`][api-initialize],
and [`preprocess`][api-preprocess].\
There is no default export.

### `createTokenizer(initialize[, options])`

Create a tokenizer.

An initial construct creates a tokenizer that processes content directly.\
The context can tokenize via the `write` method.\
A record of initial constructs creates a context whose parser
provides child context factories for the specified content types.

The tokenization context exposes the current position, character codes, events, effects, syntax extensions, hooks,
and stream slicing and serialization operations.

**Writing content**\
The `write` method accepts a character code, string, or list of [`Chunk`][chunk]s.

To write a [`Grapheme`][grapheme] as one chunk, include the grapheme in a list of chunks.\
The eos code (`null`) can be used to signal end of stream.

Intermediate writes return an empty event list,
allowing the tokenizer to continue processing content across subsequent writes.

A stream break can be written explicitly when needed.\
Running out of chunks during a nonfinal write does not implicitly insert a stream break into the stream.

Both raw and preprocessed chunks can be written.\
Empty string chunks are not supported, however.\
Use [`preprocess`][api-preprocess] to process raw input before a write,
or explicitly represent empty string chunks with [`codes.empty`][codes].

#### Overloads

```ts
function createTokenizer(
  this: void,
  initialize: Initialize,
  options?: Partial<Options> | Point | null | undefined
): Context
```

```ts
function createTokenizer(this: void, options: Initialize | Options): Context
```

#### Parameters

- `initialize` ([`Initialize`][types-initialize])
  — the initial construct, a record of initial constructs, or a function that returns either
- `options` ([`Options | Partial<Options>`][types-options] | [`Point`][point] | `null` | `undefined`)
  — the tokenizer options, the point before the first character in the content,
  or alternatively, a complete options object

#### Returns

([`Context`][context]) The tokenization context

### `initialize([constructs[, data]])`

Create an initial construct.

The returned construct repeatedly attempts matching constructs.\
If no construct matches, the current character code is consumed without producing a token.\
Omit `constructs` to consume the stream without creating tokens.

> 👉 **Note**: A successful construct must make progress when used with this initializer.\
> Use a custom initial construct when your grammar requires more control over construct selection, fallback,
> or stream termination.

#### Parameters

- `constructs` ([`Constructs`][constructs] | [`ContentType`][content-type] | `null` | `undefined`, optional)
  — the construct(s) to try or the name of a content type whose constructs should be tried
- `data` (`Partial<InitialConstruct>` | `null` | `undefined`, optional)
  — the initial construct data

#### Returns

([`InitialConstruct`][initial-construct]) The initial construct

### `preprocess([options])`

Create a preprocessor to turn a value into chunks.

The preprocessor:

- Decodes byte input into text
- Optionally omits a leading byte order mark from the decoded string
- Normalizes line ending sequences into their corresponding stream sentinels
  when recognized by `options.eol` or [`eol`][eol]
- Normalizes horizontal tabs into tab and virtual space codes
- Preserves NUL characters by default, or substitutes with the replacement character when `options.nul` is `false`
- Uses [`Intl.Segmenter`][intl-segmenter] to represent multi-code-point graphemes as grapheme chunks;
  ordinary text remains in string chunks
- Omits decoded empty strings by default; `options.allowEmptyChunk` preserves them as [`codes.empty`][codes]

Existing character code and grapheme chunks are preserved.

Each invocation of the preprocessor processes input independently.\
Decoder, tab-column, and grapheme segmentation state is **not** retained
across calls. Preprocess a complete text value when these operations need to
span arbitrary input boundaries.

#### Parameters

- `options` ([`PreprocessOptions`][preprocess-options] | `null` | `undefined`, optional)
  — the preprocessing options

#### Returns

([`Preprocessor`][preprocessor]) The preprocessor

## Types

This package is fully typed with [TypeScript][].\
It exports additional types.

### `CreateInitial`

Create an initial construct or a record of initial constructs (`type`).

```ts
type CreateInitial = (
  this: void
) => InitialConstruct | Partial<InitialConstructs>
```

#### Returns

([`InitialConstruct`][initial-construct] | [`InitialConstructs`][initial-constructs])
The initial construct or the initial construct record

### `FinalizeContext`

Finalize the tokenization context (`type`).

This hook is called after the base tokenization context has been configured
and before the initial construct starts tokenizing.\
It can be used to customize `context` fields, lifecycle hooks, and other tokenizer behavior.

```ts
type FinalizeContext = (
  this: void,
  context: Context,
  initialize: InitialConstruct | Partial<InitialConstructs>
) => null | undefined | void
```

#### Parameters

- `context` ([`Context`][context])
  — the current tokenization context
- `initialize` ([`InitialConstruct`][initial-construct] | [`InitialConstructs`][initial-constructs])
  — the initial construct, or the record of initial constructs

#### Returns

(`null` | `undefined` | `void`) Nothing

### `Info`

Stored tokenizer state (`type`).

#### Properties

- `from` (`number`)
  — the last known length of the event list
- `restore` ([`Restore`][types-restore])
  — restore the stored tokenizer state

### `Initialize`

An initial construct, a record of initial constructs, or a function that returns either (`type`).

```ts
type Initialize = CreateInitial | InitialConstruct | Partial<InitialConstructs>
```

### `Options`

Options for configuring a tokenizer (`interface`).

#### Properties

- `break` ([`CodeCheck`][code-check] | `null` | `undefined`, optional)
  — check if a character code represents a stream break
  - **default**: [`streamBreak`][stream-break]
- `breakcode` ([`CodePoint`][code-point] | `null` | `undefined`, optional)
  — the stream break code returned by lookahead when no further chunks are available
  and end of stream has not been reached
  - **default**: [`codes.break`][codes]
- `debug` (`string` | `null` | `undefined`, optional)
  — the namespace of the debug logger
  - **default**: `'mark-parser'`
- `eol` ([`CodeCheck`][code-check] | `null` | `undefined`, optional)
  — check if a character code represents a line ending
  - **default**: [`eol`][eol]
- `extensions` ([`CreateExtensions`][create-extensions] | [`Extensions`][extensions] | `null` | `undefined`, optional)
  — a syntax extension, a list of syntax extensions, or a factory function
- `finalizeContext` ([`FinalizeContext`][types-finalize-context] | `null` | `undefined`, optional)
  — finalize the tokenization context
- `from` ([`Point`][point] | `null` | `undefined`, optional)
  — the point before the first character in the content
  - **default**: `{ column: 1, line: 1, offset: 0 }`
- `initialize` ([`Initialize`][types-initialize])
  — the initial construct, a record of initial constructs, or a function that returns either
- `token` ([`CreateToken`][create-token] | `null` | `undefined`, optional)
  — create a new token
  - **default**: [`u`][u]

### `Restore`

Restore stored tokenizer state (`type`).

```ts
type Restore = (this: void) => undefined
```

#### Returns

(`undefined`) Nothing

### `Store`

Store tokenizer state (`type`).

The default implementation captures the tokenizer's current place, code, previous code, current construct,
container state, event count, and open token stack.
Restore hooks allow extensions to manage their own state.

This is a tokenizer checkpoint, not a deep snapshot of all custom context or token fields.

```ts
type Store = (this: void) => Info
```

#### Returns

([`Info`][types-info]) The stored tokenizer state

## Project

### Version

mark-parser adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-create-tokenizer]: #createtokenizerinitialize-options

[api-initialize]: #initializeconstructs-data

[api-preprocess]: #preprocessoptions

[chunk]: ../mark/src/parse/types/chunk.mts

[code-check]: ../mark/src/parse/types/code-check.mts

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[code-point]: ../mark/src/parse/types/code-point.mts

[codes]: ../mark-util-symbol/src/codes.mts

[constructs]: ../mark/src/parse/types/constructs.mts

[content-type]: ../mark/src/parse/types/content-type.mts

[context]: ../mark/src/parse/types/context.mts

[contributing]: ../../CONTRIBUTING.md

[create-extensions]: ../mark/src/parse/types/create-extensions.mts

[create-token]: ../mark/src/parse/types/create-token.mts

[eol]: ../mark-util-character/README.md#eolcode

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[extensions]: ../mark/src/parse/types/extensions.mts

[grapheme]: ../mark/src/parse/types/grapheme.mts

[initial-construct]: ../mark/src/parse/interfaces/initial-construct.mts

[initial-constructs]: ../mark/src/parse/interfaces/initial-constructs.mts

[intl-segmenter]: https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter

[mark]: ../../README.md

[micromark]: https://github.com/micromark/micromark

[point]: ../mark/src/parse/interfaces/point.mts

[preprocess-options]: ../mark/src/parse/interfaces/preprocess-options.mts

[preprocessor]: ../mark/src/parse/interfaces/preprocessor.mts

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[stream-break]: ../mark-util-character/README.md#streambreakcode

[types-create-initial]: #createinitial

[types-finalize-context]: #finalizecontext

[types-info]: #info

[types-initialize]: #initialize

[types-options]: #options

[types-restore]: #restore

[types-store]: #store

[typescript]: https://www.typescriptlang.org

[u]: https://github.com/flex-development/unist-util-builder#utype-builder

[yarn]: https://yarnpkg.com
