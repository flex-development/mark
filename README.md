# mark

[![github tag](https://img.shields.io/github/v/tag/flex-development/mark.svg?include_prereleases\&sort=date\&filter=!^mark*)](https://github.com/flex-development/mark/releases/latest)
[![codecov](https://codecov.io/gh/flex-development/mark/graph/badge.svg?token=EkkcZnDMiA)](https://codecov.io/gh/flex-development/mark)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![conventional commits](https://img.shields.io/badge/-conventional%20commits-fe5196?logo=conventional-commits\&logoColor=ffffff)](https://conventionalcommits.org)
[![typescript](https://img.shields.io/badge/-typescript-3178c6?logo=typescript\&logoColor=ffffff)](https://typescriptlang.org)
[![vitest](https://img.shields.io/badge/-vitest-6e9f18?style=flat\&logo=vitest\&logoColor=ffffff)](https://vitest.dev)
[![yarn](https://img.shields.io/badge/-yarn-2c8ebb?style=flat\&logo=yarn\&logoColor=ffffff)](https://yarnpkg.com)

modular toolkit for building extensible parsers and event-based compilers

## Contents

- [What is this?](#what-is-this)
  - [Features](#features)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [Core packages](#core-packages)
  - [Tokenization factories and constructs](#tokenization-factories-and-constructs)
  - [Utilities](#utilities)
- [Examples](#examples)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)
- [Origin](#origin)

## What is this?

`mark` is a modular toolkit for building extensible parsers and event-based compilers.

It provides the primitives for turning input into a stream of tokenization events,
then turning those events into a representation defined by the consumer.

Unlike a language-specific parser, `mark` does not prescribe a grammar, syntax tree, or compilation result.
Constructs define the syntax to recognize, and compilation extensions define what to produce from the resulting events.

The ecosystem separates parsing from compilation:

```text
input → chunks → tokenization events → compilation result
```

Preprocessors convert input into chunks.\
Tokenizers consume character codes using finite state machines
and emit `enter` and `exit` events with positional information.

Compilers process those events using configurable handlers and transforms.

Compilation results may be syntax trees, regular expressions, strings, or other consumer-defined values.
A compiler is not required if the event stream itself is the desired result.

### Features

- **Grammar-agnostic tokenization**\
  Define syntax through composable finite state machine constructs
- **Extensible parsing**\
  Configure constructs, syntax extensions, lifecycle hooks, and content-level tokenizers
- **Source-aware processing**\
  Work with Unicode code points and grapheme chunks while retaining positional information
- **Embedded content**\
  Tokenize different content types within the same document and resolve their events
- **Result-agnostic compilation**\
  Transform parser events into consumer-defined results,
  with a specialization for [`unist`][unist]-compatible syntax trees
- **Extensible type system**\
  Register token types, content types, contexts, nodes,
  and compilation values and results through TypeScript module augmentation
- **Composable packages**\
  Use individual primitives and utilities, or combine them into a parser and compiler

## When should I use this?

Use `mark` when implementing a parser whose grammar can be expressed as state machines,
particularly when its syntax, content types, or compilation behavior needs to be extensible.

For example, you might use `mark` to build a documentation comment parser, a glob pattern parser,
a parser for a configuration format, or a domain-specific language.

Use the tokenizer when you need positioned tokenization events;
use the tree compiler when you need a syntax tree, or the base compiler when you need another kind of result.

If an existing parser already supports the language and behavior you need, you may not need to implement one yourself.\
`mark` provides the infrastructure for building parsers; it is not a ready-made parser for every language.

Developers familiar with [`micromark`][micromark] will recognize the construct, state, and event model.

## Install

Runtime packages are [ESM only][esm].

In Node.js (version 22+) with [yarn][]:

```sh
yarn add @flex-development/mark @flex-development/mark-parser
```

For event compilation, also install:

```sh
yarn add @flex-development/mark-compiler
```

The `@flex-development/mark` package is type-only.\
It provides shared interfaces and types through subdomain entry points, with no root entry point.\
Import types from the relevant subdomain.

Other packages can be installed individually as needed.\
See [API](#api) for the package overview.

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { createTokenizer, initialize, preprocess } from 'https://esm.sh/@flex-development/mark-parser'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { createTokenizer, initialize, preprocess } from 'https://esm.sh/@flex-development/mark-parser'
</script>
```

## Use

The following example recognizes individual ASCII decimal digits and compiles them into a syntax tree.\
The grammar and the output node types are defined by the consumer.

```ts
import { createCompiler } from '@flex-development/mark-compiler/tree'
import {
  createTokenizer,
  initialize,
  preprocess
} from '@flex-development/mark-parser'
import { asciiDigit } from '@flex-development/mark-util-character'
import type {
  Code,
  Construct,
  Effects,
  Event,
  State,
  Token,
  TokenizeContext
} from '@flex-development/mark/parse'
import type {
  Closer,
  CompileContext,
  Extension,
  Opener,
  Root,
  Tree
} from '@flex-development/mark/tree'
import type {} from '@flex-development/mark/tree/compile'
import { u } from '@flex-development/unist-util-builder'
import type { Literal } from 'unist'

declare module '@flex-development/mark/parse' {
  interface TokenTypeMap {
    /**
     * The decimal digit token type.
     */
    digit: 'digit'
  }
}

declare module '@flex-development/mark/tree' {
  interface NodeMap {
    /**
     * A decimal digit node.
     */
    digit: Digit

    /**
     * The root node.
     */
    root: Root<Digit>
  }
}

/**
 * A decimal digit node.
 *
 * @extends {Literal}
 */
interface Digit extends Literal {
  /**
   * The node type.
   *
   * @override
   */
  type: 'digit'

  /**
   * The numeric value of the digit.
   *
   * @override
   */
  value: number
}

/**
 * The decimal digit construct.
 *
 * @const {Construct} digit
 */
const digit: Construct = {
  /**
   * Tokenize a decimal digit.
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
     * Capture a decimal digit.
     *
     * @this {void}
     *
     * @param {Code} code
     *  The current character code
     * @return {State | undefined}
     *  The next state
     */
    function start(this: void, code: Code): State | undefined {
      // cannot start a decimal digit.
      if (!asciiDigit(code)) return nok(code)

      // capture the decimal digit.
      effects.enter('digit')
      effects.consume(code)
      effects.exit('digit')

      return ok
    }
  }
}

/**
 * The tokenization context.
 *
 * @const {TokenizeContext} tokenizer
 */
const tokenizer: TokenizeContext = createTokenizer(initialize(digit))

/**
 * The list of resolved events.
 *
 * @const {Event[]} events
 */
const events: Event[] = tokenizer.write(preprocess()('a1b2', undefined, true))

/**
 * The event compilation context.
 *
 * @const {CompileContext} compiler
 */
const compiler: CompileContext = createCompiler({
  /**
   * Create the syntax tree extension.
   *
   * @this {void}
   *
   * @param {Opener} opener
   *  Create an `enter` event handler
   * @param {Closer} closer
   *  Create an `exit` event handler
   * @return {Extension}
   *  The extension
   */
  extensions(this: void, opener: Opener, closer: Closer): Extension {
    return {
      enter: {
        /**
         * Enter a decimal digit node.
         *
         * @this {CompileContext}
         *
         * @param {Token<'digit'>} token
         *  The corresponding token
         * @return {undefined}
         */
        digit(this: CompileContext, token: Token<'digit'>): undefined {
          /**
           * The new node.
           *
           * @const {Digit} node
           */
          const node: Digit = u('digit', Number(this.sliceSerialize(token)))

          return this.enter(node, token)
        }
      },
      exit: {
        digit: closer()
      }
    }
  }
})

/**
 * The compiled syntax tree.
 *
 * @const {Tree} tree
 */
const tree: Tree = compiler.compile(events)
```

The result is a `root` node containing two `digit` nodes, with source positions derived from their corresponding tokens:

```json
{
  "type": "root",
  "children": [
    {
      "type": "digit",
      "value": 1,
      "position": {
        "start": { "column": 2, "line": 1, "offset": 1 },
        "end": { "column": 3, "line": 1, "offset": 2 }
      }
    },
    {
      "type": "digit",
      "value": 2,
      "position": {
        "start": { "column": 4, "line": 1, "offset": 3 },
        "end": { "column": 5, "line": 1, "offset": 4 }
      }
    }
  ],
  "position": {
    "start": { "column": 2, "line": 1, "offset": 1 },
    "end": { "column": 5, "line": 1, "offset": 4 }
  }
}
```

The initializer tries the `digit` construct and consumes unmatched character codes without emitting tokens for them.
This fallback is specific to the initializer used here;
a language parser can define its own initialization and error behavior.

The compiler associates the `digit` token type with operations that open and close nodes.
The same events can also be compiled into a different result using the base compiler.

See [`mark-parser`][mark-parser] for tokenization,
and [`mark-compiler`][mark-compiler] for tree and custom-result compilation examples.\
See [`@flex-development/mark`][mark] for the shared type protocols and registration details.

## API

The ecosystem is organized as a collection of packages.\
Each package has its own documentation and can be used independently where appropriate.

### Core packages

| Package                                            | Description                                     |
| :------------------------------------------------- | :---------------------------------------------- |
| [`@flex-development/mark`][mark]                   | Shared interfaces, types, and type registries   |
| [`@flex-development/mark-parser`][mark-parser]     | Finite state machine tokenizer and preprocessor |
| [`@flex-development/mark-compiler`][mark-compiler] | Extensible event compiler and tree compiler     |

The shared types and compilation factories are organized into subdomains:

| Entry point                               | Description                                                   |
| :---------------------------------------- | :------------------------------------------------------------ |
| `@flex-development/mark/core`             | Shared type utilities                                         |
| `@flex-development/mark/parse`            | Preprocessing, tokenization, and syntax extensions            |
| `@flex-development/mark/compile`          | Base event compilation protocol                               |
| `@flex-development/mark/tree`             | Syntax tree compilation protocol                              |
| `@flex-development/mark/tree/compile`     | Registration of tree compilation types with the base protocol |
| `@flex-development/mark-compiler/compile` | Result-agnostic event compiler                                |
| `@flex-development/mark-compiler/tree`    | Syntax tree compiler                                          |

### Tokenization factories and constructs

| Package                                                                | Description                     |
| :--------------------------------------------------------------------- | :------------------------------ |
| [`@flex-development/mark-factory-identifier`][mark-factory-identifier] | Identifier tokenization         |
| [`@flex-development/mark-factory-markers`][mark-factory-markers]       | Marker sequence tokenization    |
| [`@flex-development/mark-factory-space`][mark-factory-space]           | Whitespace tokenization         |
| [`@flex-development/mark-record-escapes`][mark-record-escapes]         | Constructs for escape sequences |

### Utilities

| Package                                                                          | Description                                            |
| :------------------------------------------------------------------------------- | :----------------------------------------------------- |
| [`@flex-development/mark-util-character`][mark-util-character]                   | Character code predicates and utilities                |
| [`@flex-development/mark-util-chunked`][mark-util-chunked]                       | Array insertion and mutation utilities for large lists |
| [`@flex-development/mark-util-combine-extensions`][mark-util-combine-extensions] | Syntax extension composition                           |
| [`@flex-development/mark-util-decode`][mark-util-decode]                         | Input decoding                                         |
| [`@flex-development/mark-util-resolve-all`][mark-util-resolve-all]               | Construct resolver execution                           |
| [`@flex-development/mark-util-serialize`][mark-util-serialize]                   | Chunk slicing and serialization                        |
| [`@flex-development/mark-util-subtokenize`][mark-util-subtokenize]               | Embedded content tokenization                          |
| [`@flex-development/mark-util-symbol`][mark-util-symbol]                         | Shared characters, codes, and other symbols            |

## Examples

The [`examples/`][examples] directory is a playground for implementing parsers, compilers,
and extensions using the public package APIs.\
It also serves as an integration and regression testing environment for the ecosystem.

| Example                          | What it demonstrates                                                                        |
| :------------------------------- | :------------------------------------------------------------------------------------------ |
| [`docmark`][example-docmark]     | Documentation comment parsing and a modular syntax extension ecosystem                      |
| [`jack`][example-jack]           | JSON-like syntax with documentation comments, embedded content, and syntax tree compilation |
| [`micromark`][example-micromark] | Reuse of `micromark`'s CommonMark constructs with `mark`'s tokenizer                        |
| [`splat`][example-splat]         | Glob pattern parsing and syntax tree compilation                                            |

Examples are not intended to be an exhaustive collection of supported languages.\
They exercise different aspects of the toolkit and help inform its shared primitives.

## Project

### Version

mark adheres to [semver][].\
Packages are versioned independently.

The ecosystem is currently in prerelease development.

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

## Origin

`mark` grew out of work on [`docmark`][docmark], a pluggable documentation comment parser.

Its construct, state, and event model is heavily inspired by [`micromark`][micromark],
and parts of its implementation were adapted from `micromark`.
Work on parsers for other grammars motivated the separation of these primitives from any particular language
and the development of a result-agnostic compilation protocol.

One goal of `mark` is to retain a familiar model for developers who have worked with `micromark`
while making the same approach available for other kinds of parsers and compilers.

The [micromark example][example-micromark] demonstrates this relationship
by using existing [CommonMark][micromark-core-commonmark] constructs with `mark`.\
It does not imply that `mark` is a drop-in replacement for `micromark`.

[code-of-conduct]: ./CODE_OF_CONDUCT.md

[contributing]: ./CONTRIBUTING.md

[docmark]: https://github.com/flex-development/docmark

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[example-docmark]: examples/docmark/

[example-jack]: examples/jack/

[example-micromark]: examples/micromark/

[example-splat]: examples/splat/

[examples]: examples/

[mark-compiler]: packages/mark-compiler/

[mark-factory-identifier]: packages/mark-factory-identifier/

[mark-factory-markers]: packages/mark-factory-markers/

[mark-factory-space]: packages/mark-factory-space/

[mark-parser]: packages/mark-parser/

[mark-record-escapes]: packages/mark-record-escapes/

[mark-util-character]: packages/mark-util-character/

[mark-util-chunked]: packages/mark-util-chunked/

[mark-util-combine-extensions]: packages/mark-util-combine-extensions/

[mark-util-decode]: packages/mark-util-decode/

[mark-util-resolve-all]: packages/mark-util-resolve-all/

[mark-util-serialize]: packages/mark-util-serialize/

[mark-util-subtokenize]: packages/mark-util-subtokenize/

[mark-util-symbol]: packages/mark-util-symbol/

[mark]: packages/mark/

[micromark]: https://github.com/micromark/micromark

[micromark-core-commonmark]: https://github.com/micromark/micromark/tree/main/packages/micromark-core-commonmark

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[unist]: https://github.com/syntax-tree/unist

[yarn]: https://yarnpkg.com
