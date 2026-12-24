# mark-util-combine-extensions

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark-util-combine-extensions%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark-util-combine-extensions.svg)](https://npmjs.com/package/@flex-development/mark-util-combine-extensions)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark-util-combine-extensions.svg)](https://www.npmcharts.com/compare/@flex-development/mark-util-combine-extensions?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark-util-combine-extensions?cache)](https://bundlephobia.com/package/@flex-development/mark-util-combine-extensions)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark-util-combine-extensions)](https://packagephobia.now.sh/result?p=@flex-development/mark-util-combine-extensions)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mark-util-combine-extensions)](https://bundlephobia.com/package/@flex-development/mark-util-combine-extensions)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

[`mark`][mark] utility to combine extensions

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`combineExtensions<T>(extensions)`][api-combine-extensions]
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes a utility to merge multiple syntax extensions into a single normalized extension.

## When should I use this?

This package is useful when building [`mark`][mark] parsers and syntax extensions.

Use it to compose extensions that define constructs for the same content types and character codes,
or combine parser defaults with user-provided extensions.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/mark-util-combine-extensions
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { combineExtensions } from 'https://esm.sh/@flex-development/mark-util-combine-extensions'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { combineExtensions } from 'https://esm.sh/@flex-development/mark-util-combine-extensions'
</script>
```

## Use

```ts
import combineExtensions from '@flex-development/mark-util-combine-extensions'
import type {
  Extension,
  NormalizedExtension
} from '@flex-development/mark/parse'

declare module '@flex-development/mark/parse' {
  /**
   * The parser settings.
   */
  interface Settings {
    /**
     * The parser options.
     */
    options?: {
      /**
       * The maximum depth.
       */
      maxDepth?: number | null | undefined

      /**
       * Whether strict parsing is enabled.
       */
      strict?: boolean | null | undefined
    } | null | undefined
  }
}

/**
 * The default syntax extension.
 *
 * @const {Extension} defaults
 */
const defaults: Extension = {
  disable: { null: ['legacySyntax'] },
  settings: { options: { maxDepth: 32, strict: false } }
}

/**
 * The combined syntax extension.
 *
 * @const {NormalizedExtension} extension
 */
const extension: NormalizedExtension = combineExtensions(defaults, () => {
  return new Set<Extension>([
    { settings: { options: { strict: true } } },
    { disable: { null: ['experimentalSyntax'] } }
  ])
})

console.log(extension)
```

...yields

```sh
{
  disable: { null: [ 'experimentalSyntax', 'legacySyntax' ] },
  settings: { options: { maxDepth: 32, strict: true } }
}
```

## API

This package exports the identifier [`combineExtensions`][api-combine-extensions].\
The default export is `combineExtensions`.

### `combineExtensions<T>(extensions)`

Combine multiple extensions into one.

Construct records and other list-valued hooks are combined by key.\
Settings are merged recursively when both values are plain objects.

Nullish arguments are ignored.

#### Overloads

```ts
function combineExtensions<T extends NormalizedExtension>(
  extensions: CreateExtensions | Extensions | null | undefined
): T
```

```ts
function combineExtensions<T extends NormalizedExtension>(
  ...extensions: (CreateExtensions | Extensions | null | undefined)[]
): T
```

#### Type Parameters

- `T` ([`NormalizedExtension`][normalized-extension])
  — the combined extension type

#### Parameters

- `extensions` ([`CreateExtensions`][create-extensions] | [`Extensions`][extensions] | `null` | `undefined`)
  — the extension, collection of extensions, or extension factory
- `...extensions` (([`CreateExtensions`][create-extensions] | [`Extensions`][extensions] | `null` | `undefined`)\[])
  — the extensions to combine

#### Returns

(`T`) The combined extension.\
If no extensions are provided, an empty object is returned.\
The type parameter does not validate that the result contains any specific fields

## Types

This package is fully typed with [TypeScript][].\
It exports no additional types.

## Project

### Version

mark-util-combine-extensions adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-combine-extensions]: #combineextensionstextensions

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[create-extensions]: ../mark/src/parse/types/create-extensions.mts

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[extensions]: ../mark/src/parse/types/extensions.mts

[mark]: ../../README.md

[normalized-extension]: ../mark/src/parse/types/normalized-extension.mts

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
