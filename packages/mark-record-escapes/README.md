# mark-record-escapes

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark-record-escapes%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark-record-escapes.svg)](https://npmjs.com/package/@flex-development/mark-record-escapes)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark-record-escapes.svg)](https://www.npmcharts.com/compare/@flex-development/mark-record-escapes?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark-record-escapes?cache)](https://bundlephobia.com/package/@flex-development/mark-record-escapes)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark-record-escapes)](https://packagephobia.now.sh/result?p=@flex-development/mark-record-escapes)
[![tree shaking suppport](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mark-record-escapes)](https://bundlephobia.com/package/@flex-development/mark-record-escapes)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

[mark][] constructs to parse escape sequences.

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
- [Types](#types)
- [Contribute](#contribute)

## What is this?

This package exposes constructs to parse escape sequences.

## When should I use this?

This package may be useful when build your own mark-supported parsers and ecosystems.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/mark-record-escapes
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import {
  characterEscape,
  hexEscape,
  nulEscape,
  unicodeEscape
} from 'https://esm.sh/@flex-development/mark-record-escapes'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import {
    characterEscape,
    hexEscape,
    nulEscape,
    unicodeEscape
  } from 'https://esm.sh/@flex-development/mark-record-escapes'
</script>
```

## Use

**TODO**: use

## API

**TODO**: api

## Types

This package is fully typed with [TypeScript][].\
It exports no additional types.

## Project

### Version

mark-record-escapes adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long-term stability by sponsoring Flex Development.

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[mark]: ../../README.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[semver]: https://semver.org

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
