# mark-factory-space

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark-factory-space%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark-factory-space.svg)](https://npmjs.com/package/@flex-development/mark-factory-space)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark-factory-space.svg)](https://www.npmcharts.com/compare/@flex-development/mark-factory-space?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark-factory-space?cache)](https://bundlephobia.com/package/@flex-development/mark-factory-space)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark-factory-space)](https://packagephobia.now.sh/result?p=@flex-development/mark-factory-space)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mark-factory-space)](https://bundlephobia.com/package/@flex-development/mark-factory-space)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

[`mark`][mark] factory to parse whitespace

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`factorySpace(effects, ok[, options])`][api-factory]
- [Types](#types)
  - [`Options`][types-options]
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes states to parse whitespace.\
The whitespace matcher can be customized.

## When should I use this?

Use this factory when implementing constructs that consume whitespace, such as indentation, padding, or separators.

Whitespace can be consumed with or without emitting a token,
and the number of matching character codes to consume can be limited.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/mark-factory-space
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { factorySpace } from 'https://esm.sh/@flex-development/mark-factory-space'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { factorySpace } from 'https://esm.sh/@flex-development/mark-factory-space'
</script>
```

## Use

Use the factory to define a whitespace construct:

```ts
import { factorySpace } from '@flex-development/mark-factory-space'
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
 * The whitespace construct.
 *
 * @const {Construct} whitespace
 */
const whitespace: Construct = {
  /**
   * Tokenize whitespace.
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
    return factorySpace(effects, ok, { max: 3, nok, type: 'whitespace' })
  }
}

/**
 * The tokenization context.
 *
 * @const {TokenizeContext} context
 */
const context: TokenizeContext = createTokenizer(initialize([whitespace]))

/**
 * The list of events.
 *
 * @const {Event[]} events
 */
const events: Event[] = context.write(['   x  ', codes.eos])

/**
 * The whitespace runs.
 *
 * @const {string[]} runs
 */
const runs: string[] = events
  .filter(([event]) => event === ev.exit)
  .map(([, token, self]) => self.sliceSerialize(token))

// runs: ['  ', ' ', '  ']
```

The initializer consumes character codes that do not match the construct without producing events for them.

The limit is exclusive and applies to each invocation of the factory.\
Here, each token spans at most two matching character codes.

## API

This package exports the identifier [`factorySpace`][api-factory].\
The default export is `factorySpace`.

### `factorySpace(effects, ok[, options])`

Tokenize whitespace.

By default, the factory consumes character codes matched by the [`whitespace`][whitespace] predicate.\
A custom matcher can be supplied through `options.test`.\
The [`eos`][eos] code cannot be matched.

If no matching codes can be consumed, the factory switches to `options.nok` when provided, or to `ok` otherwise,
without emitting a token or consuming any character codes.

The limit counts matching character codes, not source offsets or columns.\
Normalized horizontal tabs and their virtual spaces each count as one code.\
For example, a limit of `3` permits at most two (`2`) codes to be consumed; a limit of `1` permits none.\
A limit of `0`, `null`, or `undefined` imposes no bound.

#### Overloads

```ts
function factorySpace(
  this: void,
  effects: Effectors,
  ok: State,
  options?: Options | null | undefined
): State
```

```ts
function factorySpace(
  this: void,
  effects: Effectors,
  ok: State,
  type?: TokenType | null | undefined,
  max?: number | null | undefined
): State
```

#### Parameters

- `effects` ([`Effectors`][effectors])
  — the context object used to transition the state machine
- `ok` ([`State`][state])
  — the successful tokenization state
- `options` ([`Options`][types-options] | `null` | `undefined`, optional)
  — the tokenization options
- `type` ([`TokenType`][token-type] | `null` | `undefined`, optional)
  — the token type to capture whitespace as.\
  if omitted, whitespace will be captured without emitting a token
- `max` (`number` | `null` | `undefined`, optional)
  — the maximum number of whitespace codes to consume (exclusive)

#### Returns

([`State`][state]) The initial state

## Types

This package is fully typed with [TypeScript][].\
It exports additional types.

### `Options`

Options for tokenizing whitespace (`interface`).

### Properties

- `fields` ([`TokenFields`][token-fields] | `null` | `undefined`, optional)
  — the fields to apply to the emitted token
- `max` (`number` | `null` | `undefined`, optional)
  — the maximum number of whitespace codes to consume (exclusive).\
  a value of `0`, `null`, or `undefined` imposes no limit
- `nok` ([`State`][state] | `null` | `undefined`, optional)
  — the failed tokenization state.\
  this state is switched to when no whitespace can be captured.\
  if omitted, the successful tokenization state is used instead
- `test` ([`CodeCheck`][code-check] | `null` | `undefined`, optional)
  — the whitespace matcher
  - **default**: [`whitespace`][whitespace]
- `type` ([`TokenType`][token-type] | `null` | `undefined`, optional)
  — the token type to capture whitespace as.\
  if omitted, whitespace will be captured without emitting a token

## Project

### Version

mark-factory-space adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-factory]: #factoryspaceeffects-ok-options

[code-check]: ../mark/src/parse/types/code-check.mts

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[effectors]: ../mark/src/parse/types/effectors.mts

[eos]: ../mark-util-character/README.md#eoscode

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[mark]: ../../README.md

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[state]: ../mark/src/parse/types/state.mts

[token-fields]: ../mark/src/parse/interfaces/token-fields.mts

[token-type]: ../mark/src/parse/types/token-type.mts

[types-options]: #options

[typescript]: https://www.typescriptlang.org

[whitespace]: ../mark-util-character/README.md#whitespacecode

[yarn]: https://yarnpkg.com
