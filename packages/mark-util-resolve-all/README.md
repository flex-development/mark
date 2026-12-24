# mark-util-resolve-all

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark-util-resolve-all%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark-util-resolve-all.svg)](https://npmjs.com/package/@flex-development/mark-util-resolve-all)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark-util-resolve-all.svg)](https://www.npmcharts.com/compare/@flex-development/mark-util-resolve-all?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark-util-resolve-all?cache)](https://bundlephobia.com/package/@flex-development/mark-util-resolve-all)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark-util-resolve-all)](https://packagephobia.now.sh/result?p=@flex-development/mark-util-resolve-all)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mark-util-resolve-all)](https://bundlephobia.com/package/@flex-development/mark-util-resolve-all)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

[`mark`][mark] utility to call `resolveAll` handlers

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`resolveAll(constructs, events, context)`][api-resolve-all]
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes a utility to run the `resolveAll` handlers of syntax constructs
over a [`mark`][mark] event stream.\
Each distinct handler is called once, in the order it is first encountered.

## When should I use this?

This package is useful when implementing parser finalization or custom event resolution that needs to apply multiple
`resolveAll` handlers to the same event stream.

Use it after tokenization when constructs need to inspect or resolve events across a complete piece of content.\
[`mark-parser`][mark-parser] already uses this utility to run the registered handlers when a tokenizer reaches the end
of its stream.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/mark-util-resolve-all
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { resolveAll } from 'https://esm.sh/@flex-development/mark-util-resolve-all'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { resolveAll } from 'https://esm.sh/@flex-development/mark-util-resolve-all'
</script>
```

## Use

```ts
import { resolveAll } from '@flex-development/mark-util-resolve-all'
import type { Construct, Context, Event } from '@flex-development/mark/parse'

/**
 * Resolve events after tokenization.
 *
 * @this {void}
 *
 * @param {Partial<Construct>[]} constructs
 *  The constructs whose handlers may be called
 * @param {Context} context
 *  The tokenization context
 * @return {Event[]}
 *  The resolved events
 */
function finalize(
  this: void,
  constructs: Partial<Construct>[],
  context: Context
): Event[] {
  context.events = resolveAll(constructs, context.events, context)
  return context.events
}
```

The caller is responsible for selecting the constructs whose handlers should run.\
For normal parser finalization, this includes constructs that were successful in the content at least once.

## API

This package exports the identifier [`resolveAll`][api-resolve-all].\
The default export is `resolveAll`.

### `resolveAll(constructs, events, context)`

Call the `resolveAll` handlers.

Each distinct handler is called once, in the order it is first encountered.\
If multiple constructs share a handler, the handler is called only once per invocation.\
Each handler receives the events returned by the previous handler and the provided tokenization `context`.

> 👉 **Note**: Handlers can mutate the event array or return a new array.\
> Use the returned array to continue processing the resolved events.\
> This function does not reassign `context.events` or mutate it directly.

#### Parameters

- `constructs` ([`Partial<Construct>[]`][construct])
  — the constructs whose handlers may be called
- `events` ([`Event[]`][event])
  — the current list of events
- `context` ([`Context`][context])
  — the tokenization context

#### Returns

([`Event[]`][event]) The list of resolved events.\
If no handlers are called, `events` is returned unchanged.

## Types

This package is fully typed with [TypeScript][].\
It exports no additional types.

## Project

### Version

mark-util-resolve-all adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-resolve-all]: #resolveallconstructs-events-context

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[construct]: ../mark/src/parse/interfaces/construct.mts

[context]: ../mark/src/parse/types/context.mts

[contributing]: ../../CONTRIBUTING.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[event]: ../mark/src/parse/types/event.mts

[mark-parser]: ../mark-parser/README.md

[mark]: ../../README.md

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
