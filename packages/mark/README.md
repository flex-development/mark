# mark

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark.svg)](https://npmjs.com/package/@flex-development/mark)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark.svg)](https://www.npmcharts.com/compare/@flex-development/mark?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark?cache)](https://bundlephobia.com/package/@flex-development/mark)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark)](https://packagephobia.now.sh/result?p=@flex-development/mark)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

core types and interfaces for [`mark`][mark]

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
  - [Entry points](#entry-points)
  - [Registering parser types](#registering-parser-types)
  - [Registering compiler types](#registering-compiler-types)
  - [Working with syntax trees](#working-with-syntax-trees)
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

The shared type system for [`mark`][mark], a modular toolkit for building parsers and event-based compilers.

This package defines the contracts for preprocessing input, tokenizing syntax with finite state machines,
composing extensions, and compiling parser events into results such as syntax trees or regular expressions.

## When should I use this?

Use this package when implementing a parser, compiler, extension,
or utility that works with the `mark` parsing or compilation protocols.

This package only provides types.\
For runtime implementations, see [`mark-parser`][mark-parser] and [`mark-compiler`][mark-compiler].\
For shared symbols, see [`mark-util-symbol`][mark-util-symbol].

See the [examples][] directory for implementations of parsers, compilers, and extensions.

## Install

In Node.js with [yarn][]:

```sh
yarn add @flex-development/mark
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

## Use

### Entry points

Types are organized into the following subdomains:

| Entry point                           | Description                                                          |
| :------------------------------------ | :------------------------------------------------------------------- |
| `@flex-development/mark/core`         | Shared type utilities                                                |
| `@flex-development/mark/parse`        | Preprocessing, parsing, tokenization, and syntax extensions          |
| `@flex-development/mark/compile`      | Event compilation and compilation extensions                         |
| `@flex-development/mark/tree`         | Syntax tree event compilation                                        |
| `@flex-development/mark/tree/compile` | Registration of syntax tree types with the base compilation protocol |

Import types directly from the relevant entry point:

```ts
import type { Event, Token } from '@flex-development/mark/parse'
```

There is no root entry point at `@flex-development/mark`.

The following examples illustrate registrations in independent TypeScript programs.\
Module augmentations are shared throughout a TypeScript program,
and registered types are not scoped to individual parser or compiler instances.

### Registering parser types

The parsing protocol is extensible through TypeScript module augmentation.

A parser can register the content and token types it supports:

```ts
import type { Token } from '@flex-development/mark/parse'

declare module '@flex-development/mark/parse' {
  interface ContentTypeMap {
    text: 'text'
  }

  interface TokenTypeMap {
    word: 'word'
  }
}

type WordToken = Token<'word'>
```

Registered token types are also reflected in the compilation handler types.

### Registering compiler types

The base compilation protocol is both value and result agnostic.

A compiler that builds regular expressions from string fragments can register its compilation value and result types:

```ts
import type { Compile } from '@flex-development/mark/compile'

declare module '@flex-development/mark/compile' {
  interface CompileResultMap {
    regex: RegExp
  }

  interface CompileValueMap {
    source: string
  }
}

type RegexCompiler = Compile
```

The registered compilation result becomes part of the return type of `Compile`.\
Libraries implementing custom compilation contexts can register them in `ContextMap`.

### Working with syntax trees

When using the `tree` subdomain, import `@flex-development/mark/tree/compile` in your TypeScript program.\
This entry point registers the syntax tree compilation context, nodes, and trees with the base compilation protocol.

Instead of registering nodes directly in the base compilation maps, **register custom nodes by augmenting `NodeMap`**.

For example:

```ts
import type { Root } from '@flex-development/mark/tree'
import type {} from '@flex-development/mark/tree/compile'

interface Text {
  type: 'text'
  value: string
}

type Document = Root<Text>

declare module '@flex-development/mark/tree' {
  interface FragmentChildMap {
    text: Text
  }

  interface NodeMap {
    root: Document
    text: Text
  }
}
```

## Types

This package is fully typed with [TypeScript][].\
It only exports interfaces and types.\
The API is documented in the type declarations for each entry point.

## Project

### Version

mark adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long-term stability by sponsoring Flex Development.

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[examples]: ../../examples

[mark]: ../../README.md

[mark-compiler]: ../mark-compiler/README.md

[mark-parser]: ../mark-parser/README.md

[mark-util-symbol]: ../mark-util-symbol/README.md

[semver]: https://semver.org

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
