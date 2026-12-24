# mark-factory-markers

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark-factory-markers%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark-factory-markers.svg)](https://npmjs.com/package/@flex-development/mark-factory-markers)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark-factory-markers.svg)](https://www.npmcharts.com/compare/@flex-development/mark-factory-markers?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark-factory-markers?cache)](https://bundlephobia.com/package/@flex-development/mark-factory-markers)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark-factory-markers)](https://packagephobia.now.sh/result?p=@flex-development/mark-factory-markers)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mark-factory-markers)](https://bundlephobia.com/package/@flex-development/mark-factory-markers)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

[`mark`][mark] factory to parse markers

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`factoryMarkers(effects, ok, nok, markers)`][api-factory]
  - [`fromString(string)`][api-from-string]
  - [`normalize<T>(marker)`][api-normalize]
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes states to parse markers, as well as utilities to create and normalize marker configurations.

## When should I use this?

This package is useful when implementing constructs that recognize syntactical markers,
such as delimiters, comment markers, or operators.\
A sequence of character codes and predicates can also be specified instead of implementing a state for each marker.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/mark-factory-markers
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { factoryMarkers, fromString } from 'https://esm.sh/@flex-development/mark-factory-markers'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { factoryMarkers, fromString } from 'https://esm.sh/@flex-development/mark-factory-markers'
</script>
```

## Use

Use the factory to define a construct that tokenizes an arrow operator:

```ts
import { factoryMarkers } from '@flex-development/mark-factory-markers'
import { createTokenizer, initialize } from '@flex-development/mark-parser'
import { codes, ev } from '@flex-development/mark-util-symbol'
import type {
  Construct,
  Effects,
  Event,
  State,
  TokenizeContext
} from '@flex-development/mark/parse'

/**
 * The arrow construct.
 *
 * @const {Construct} arrow
 */
const arrow: Construct = {
  /**
   * Tokenize an arrow operator.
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
    return factoryMarkers(effects, ok, nok, [
      { code: codes.equals, type: 'equals' },
      { code: codes.greaterThan, type: 'arrowHead' }
    ])
  }
}

/**
 * The tokenization context.
 *
 * @const {TokenizeContext} context
 */
const context: TokenizeContext = createTokenizer(initialize([arrow]))

/**
 * The list of events.
 *
 * @const {Event[]} events
 */
const events: Event[] = context.write(['=x =>', codes.eos])

/**
 * The markers.
 *
 * @const {string[]} markers
 */
const markers: string[] = events
  .filter(([event]) => event === ev.exit)
  .map(([, token, self]) => self.sliceSerialize(token))

// markers: ['=', '>']
```

The initializer tries the construct at each character code, reverting its effects when it fails.\
The initial `=` in the input does not produce a marker token because it is not followed by `>`.

Use [`fromString`][api-from-string] to create a sequence of literal markers
when individual marker tokens are not required:

```ts
import { fromString } from '@flex-development/mark-factory-markers'
import type { MarkerSequence } from '@flex-development/mark/parse'

/**
 * The opening comment markers.
 *
 * @const {MarkerSequence} markers
 */
const markers: MarkerSequence = fromString('/*')

// markers: [{ code: 47 }, { code: 42 }]
```

## API

This package exports the identifiers [`factoryMarkers`][api-factory], [`fromString`][api-from-string],
and [`normalize`][api-normalize].\
The default export is `factoryMarkers`.

### `factoryMarkers(effects, ok, nok, markers)`

Create a state that tokenizes a sequence of markers.

The returned state consumes each marker in `markers` in order.\
Each marker with a specified token type produces a token.

If the input fails to match on a required marker, tokenization fails without consuming the mismatching character code.\
If failure occurs at an optional marker, tokenization terminates successfully without consuming that character code.

The [`eos`][eos] code cannot be consumed as a marker.

#### Parameters

- `effects` ([`Effectors`][effectors])
  — the context object used to transition the state machine
- `ok` ([`State`][state])
  — the successful tokenization state
- `nok` ([`State`][state])
  — the failed tokenization state
- `markers` ([`CodeCheck`][code-check] | [`Markers`][markers])
  — the marker matcher, code, info object, or sequence

#### Returns

([`State`][state]) The initial state

### `fromString(string)`

Create a marker sequence from a non-empty string.

Each Unicode code point in the string is represented by a marker info object
containing its corresponding character code.

The string is not preprocessed.

#### Parameters

- `string` (`string`)
  — the marker string

#### Returns

([`MarkerSequence`][marker-sequence]) The marker sequence

### `normalize<T>(marker)`

Normalize a marker configuration.

Marker info objects are returned as-is.\
Marker codes and predicates are converted to info objects.

#### Type Parameters

- `T` ([`MarkerInfo`][marker-info])
  — the marker info

#### Parameters

- `marker` ([`CodeCheck`][code-check] | [`Marker`][marker] | `T`)
  — the marker matcher, code, or info object

#### Returns

(`T`) The marker info object

## Types

This package is fully typed with [TypeScript][].\
It exports no additional types.

## Project

### Version

mark-factory-markers adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-factory]: #factorymarkerseffects-ok-nok-markers

[api-from-string]: #fromstringstring

[api-normalize]: #normalizetmarker

[code-check]: ../mark/src/parse/types/code-check.mts

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[effectors]: ../mark/src/parse/types/effectors.mts

[eos]: ../mark-util-character/README.md#eoscode

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[mark]: ../../README.md

[marker-info]: ../mark/src/parse/interfaces/marker-info.mts

[marker-sequence]: ../mark/src/parse/types/marker-sequence.mts

[marker]: ../mark/src/parse/types/marker.mts

[markers]: ../mark/src/parse/types/markers.mts

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[state]: ../mark/src/parse/types/state.mts

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
