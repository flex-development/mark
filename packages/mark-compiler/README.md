# mark-compiler

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark-compiler%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark-compiler.svg)](https://npmjs.com/package/@flex-development/mark-compiler)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark-compiler.svg)](https://www.npmcharts.com/compare/@flex-development/mark-compiler?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark-compiler?cache)](https://bundlephobia.com/package/@flex-development/mark-compiler)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark-compiler)](https://packagephobia.now.sh/result?p=@flex-development/mark-compiler)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mark-compiler)](https://bundlephobia.com/package/@flex-development/mark-compiler)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

extensible event compiler for [`mark`][mark]

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`@flex-development/mark-compiler/compile`](#compile)
    - [`create(options)`][api-create-compile]
  - [`@flex-development/mark-compiler/tree`](#tree)
    - [`create([options])`][api-create-tree]
  - [Event compilation](#event-compilation)
- [Types](#types)
  - [`@flex-development/mark-compiler/compile`](#flex-developmentmark-compilercompile)
    - [`Enterer`][types-enterer]
    - [`Exiter`][types-exiter]
    - [`FinalizeContext`][types-finalize-context-compile]
    - [`Options`][types-options-compile]
  - [`@flex-development/mark-compiler/tree`](#flex-developmentmark-compilertree)
    - [`FinalizeContext`][types-finalize-context-tree]
    - [`Options`][types-options-tree]
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package provides an extensible event compiler and a specialization for producing syntax trees.

Compilation handlers associate token types with operations that produce compilation values.
Listeners, processing hooks, and transforms provide additional control over event processing and compilation results.

The base compiler is result-agnostic.\
The tree compiler specializes its operations for producing syntax trees.

## When should I use this?

Use this package when transforming a parser's event stream into a syntax tree or another representation.

Use `@flex-development/mark-compiler/tree` when producing [unist][]-compatible syntax trees.

Use `@flex-development/mark-compiler/compile` when producing other compilation results,
or when implementing a compiler with its own value management operations.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/mark-compiler
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { createCompiler } from 'https://esm.sh/@flex-development/mark-compiler/tree'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { createCompiler } from 'https://esm.sh/@flex-development/mark-compiler/tree'
</script>
```

## Use

To run the examples, also install the parser, shared types, and character utilities:

```sh
yarn add @flex-development/mark @flex-development/mark-parser @flex-development/mark-util-character
yarn add -D @types/unist
```

Both compilers consume the same event stream.\
In the following examples, we'll compile runs of ASCII decimal digits into two different representations.

### Parse input

Start with the digit sequence construct from [`mark-parser`][mark-parser]'s `README`.\
Here, a shared module exports a function that produces parser events.

`events.mts`:

```ts
import type { Code, Construct, Event, State } from '@flex-development/mark/parse'
import { createTokenizer, initialize, preprocess } from '@flex-development/mark-parser'
import { asciiDigit } from '@flex-development/mark-util-character'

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
  tokenize(effects, ok, nok) {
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
 * Parse digit sequences.
 *
 * @this {void}
 *
 * @param {string} value
 *  The input
 * @return {Event[]}
 *  The resolved events
 */
export function parse(this: void, value: string): Event[] {
  return createTokenizer(initialize(number)).write(
    preprocess()(value, undefined, true)
  )
}
```

### Compile a syntax tree

Register the nodes that the compiler can create,
then associate the `number` token type with node entry and exit handlers.

`ast.mts`:

```ts
import type { Root, Tree } from '@flex-development/mark/tree'
import type {} from '@flex-development/mark/tree/compile'
import { createCompiler } from '@flex-development/mark-compiler/tree'
import type { Literal } from 'unist'
import { parse } from './events.mts'

/**
 * A numeric literal node.
 *
 * @extends {Literal}
 */
interface NumberNode extends Literal {
  type: 'number'
  value: number
}

declare module '@flex-development/mark/tree' {
  interface NodeMap {
    number: NumberNode
    root: Root<NumberNode>
  }
}

const compiler = createCompiler({
  extensions: (open, close) => ({
    enter: {
      number: open((): NumberNode => ({ type: 'number', value: 0 }))
    },
    exit: {
      number: close(function (token) {
        // set the node's value before exiting it.
        const node = this.stack.at(-1)
        if (node?.type !== 'number') throw new Error('expected number node')
        node.value = Number(this.sliceSerialize(token))
        return undefined
      })
    }
  })
})

/**
 * The compiled syntax tree.
 *
 * @const {Tree} tree
 */
const tree: Tree = compiler.compile(parse('12 34'))
```

The compiler appends nodes to their parents when entered, and assigns source positions using the corresponding tokens.\
The result is a `root` node containing the numeric literal nodes:

```json
{
  "type": "root",
  "children": [
    {
      "type": "number",
      "value": 12,
      "position": {
        "start": { "column": 1, "line": 1, "offset": 0 },
        "end": { "column": 3, "line": 1, "offset": 2 }
      }
    },
    {
      "type": "number",
      "value": 34,
      "position": {
        "start": { "column": 4, "line": 1, "offset": 3 },
        "end": { "column": 6, "line": 1, "offset": 5 }
      }
    }
  ],
  "position": {
    "start": { "column": 1, "line": 1, "offset": 0 },
    "end": { "column": 6, "line": 1, "offset": 5 }
  }
}
```

The type-only import `@flex-development/mark/tree/compile` registers tree compilation types
with the base event compilation protocol.\
See [`mark`][mark] for more information about its type registries.

### Compile a custom result

The base compiler does not require a syntax tree.\
In this example, compilation values are numbers and number arrays, and the result is an array of numbers.

Run the two compiler examples in separate TypeScript projects, each with a copy of `events.mts`.\
This example does not use the tree compilation registrations from the previous example.

`compile.mts`:

```ts
import type { CompileResult } from '@flex-development/mark/compile'
import create from '@flex-development/mark-compiler/compile'
import { parse } from './events.mts'

declare module '@flex-development/mark/compile' {
  interface CompileResultMap {
    numbers: number[]
  }

  interface CompileValueMap {
    number: number
    numbers: number[]
  }
}

const compiler = create({
  buffer() {
    // start capturing values into a temporary array.
    this.stack.push([])
    return undefined
  },
  enter() {
    // the compiler pushes the entered value onto the stack.
    return undefined
  },
  exit(value) {
    // the exited value has already been removed from the stack.
    const parent = this.stack.at(-1)

    if (!Array.isArray(parent) || typeof value !== 'number') {
      throw new Error('expected number and parent array')
    }

    parent.push(value)
    return undefined
  },
  initialize() {
    // create the result before processing events.
    return []
  },
  extensions: (_open, close) => ({
    enter: {
      number(token) {
        return this.enter(Number(this.sliceSerialize(token)), token)
      }
    },
    exit: {
      number: close()
    }
  })
})

/**
 * The compiled numbers.
 *
 * @const {CompileResult} numbers
 */
const numbers: CompileResult = compiler.compile(parse('12 34'))

// numbers: [12, 34]
```

The value entry and exit operations determine how values are collected into the result.\
The compiler manages the stacks and dispatches the event handlers.

> 👉 **Note**: Each compilation context is intended for a single compilation.
> Create a new context for each call to `compile`.

## API

This package has two entry points.\
There is no root entry point.

### compile

`@flex-development/mark-compiler/compile`

This entry point exports the identifier `create`.\
The default export is `create`.

#### `create(options)`

Create an event compiler.

The compiler processes parser events using configurable handlers, listeners, processing hooks, and transforms.

The initialization, buffering, value entry, and value exit operations determine the structure of the compilation result.

> 👉 **Note**: A compilation context is intended for a single compilation.\
> Create a new context for each compilation.

##### Parameters

- `options` ([`Options`][types-options-compile])
  — options for creating the compiler

##### Returns

([`Context`][context-compile]) The event compilation context

### tree

`@flex-development/mark-compiler/tree`

This entry point exports the identifier [`create`][api-create-tree] (also exported as `createCompiler`).\
The default export is `create`.

#### `create([options])`

Create an event compiler that produces a syntax tree.

The compiler specializes the base event compilation protocol with operations
for creating, entering, exiting, and buffering nodes.

Nodes are appended to their parents when entered, and their positions are established using the associated tokens.\
The position of the root node is established using the event stream.

> 👉 **Note**: A compilation context is intended for a single compilation.\
> Create a new context for each compilation.

##### Parameters

- `options` ([`Options`][types-options-tree] | `null` | `undefined`, optional)
  — options for creating the compiler

##### Returns

([`Context`][context-tree]) The event compilation context

### Event compilation

Both factories create single-use contexts with a `compile([events])` method.

During compilation:

1. The initial result is created and pushed onto the value stack
2. Preprocessing hooks run
3. Each event's before listeners, token handler, and after listeners run in order
4. Remaining open tokens are checked
5. Postprocessing hooks run
6. Transforms are applied in order.\
   Returning `null` or `undefined` from a transform preserves the current result

Before event handling begins, the default `sliceSerialize` returns an empty string.\
During event handling, `sliceSerialize` is provided by the tokenizer associated with the current event.
This lets handlers serialize token ranges against the appropriate chunk stream, including streams from child tokenizers.

Extension listeners, processing hooks, and transforms are collected in extension order.\
Later `enter` and `exit` handlers replace earlier handlers for the same token type.\
Custom extension fields can be handled using `takeExtension`.

## Types

This package is fully typed with [TypeScript][].\
It exports additional types.\
The shared compilation protocols and type registries are defined in [`mark`][mark].

### `@flex-development/mark-compiler/compile`

#### `Enterer`

Enter a compilation value (`type`).

> 👉 **Note**: Neither `value` nor its corresponding `token` have been added to their respective stacks yet.

```ts
type Enterer = (this: Context, value: CompileValue, token: Token) => undefined
```

##### Parameters

- **`this`** ([`Context`][context-compile])
  — the event compilation context
- `value` ([`CompileValue`][compile-value])
  — the compilation value
- `token` ([`Token`][token])
  — the token associated with the `value`

##### Returns

(`undefined`) Nothing

#### `Exiter`

Exit a compilation value (`type`).

> 👉 **Note**: Both `value` and its corresponding `token` have already been removed from their respective stacks.

```ts
type Exiter = (this: Context, value: CompileValue, token: Token) => undefined
```

##### Parameters

- **`this`** ([`Context`][context-compile])
  — the event compilation context
- `value` ([`CompileValue`][compile-value])
  — the exited compilation value
- `token` ([`Token`][token])
  — the token associated with the compilation value

##### Returns

(`undefined`) Nothing

#### `FinalizeContext`

Finalize the compilation context (`type`).

```ts
type FinalizeContext = (
  this: void,
  context: Context,
  options: Options
) => null | undefined | void
```

##### Parameters

- `context` ([`Context`][context-compile])
  — the event compilation context
- `options` ([`Options`][types-options-compile])
  — the options used to create the compiler

##### Returns

(`null` | `undefined` | `void`) Nothing

#### `Options`

Options for configuring an event compiler (`interface`).

##### Properties

- `buffer` ([`Buffer`][buffer])
  — start capturing output into a temporary compilation value
- `enter` ([`Enterer`][types-enterer])
  — enter a compilation value.\
  the compiler will update the value and token stacks after this operation
- `exit` ([`Exiter`][types-exiter])
  — exit a compilation value.\
  the compiler will update the value and token stacks before this operation
- `extensions` ([`Extensions`][extensions-compile] | `null` | `undefined`, optional)
  — an extension, collection of extensions, or extension factory
- `finalizeContext` ([`FinalizeContext`][types-finalize-context-compile] | `null` | `undefined`, optional)
  — finalize the compilation context
- `from` ([`Point`][point] | `null` | `undefined`, optional)
  — the point before the first character in the content
  - **default**: `{ column: 1, line: 1, offset: 0 }`
- `initialize` ([`InitializeResult`][initialize-result])
  — create the initial compilation result
- `serializeValue` ([`SerializeValue`][serialize-value] | `null` | `undefined`, optional)
  — serialize a compilation value.\
  by default, `undefined` is preserved, and all other values are converted to strings with `String`
  - **default**: `String`
- `takeExtension` ([`TakeExtension`][take-extension-compile] | `null` | `undefined`, optional)
  — merge additional extension fields into the compiler configuration

### `@flex-development/mark-compiler/tree`

#### `FinalizeContext`

Finalize the compilation context (`type`).

```ts
type FinalizeContext = (
  this: void,
  context: Context,
  options: Options
) => null | undefined | void
```

##### Parameters

- `context` ([`Context`][context-tree])
  — the event compilation context
- `options` ([`Options`][types-options-tree])
  — the options used to create the compiler

##### Returns

(`null` | `undefined` | `void`) Nothing

#### `Options`

Options for configuring an event compiler (`interface`).

##### Properties

- `extensions` ([`Extensions`][extensions-tree] | `null` | `undefined`, optional)
  — an extension, collection of extensions, or extension factory
- `finalizeContext` ([`FinalizeContext`][types-finalize-context-tree] | `null` | `undefined`, optional)
  — finalize the compilation context
- `from` ([`Point`][point] | `null` | `undefined`, optional)
  — the point before the first character in the content
  - **default**: `{ column: 1, line: 1, offset: 0 }`
- `serializeNode` ([`SerializeNode`][serialize-node] | `null` | `undefined`, optional)
  — serialize a node.\
  by default, `undefined` is preserved, and nodes are converted to strings with `String`
  - **default**: `String`
- `takeExtension` ([`TakeExtension`][take-extension-tree] | `null` | `undefined`, optional)
  — merge additional extension fields into the compiler configuration

## Project

### Version

mark-compiler adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long-term stability by sponsoring Flex Development.

[api-create-compile]: #createoptions

[api-create-tree]: #createoptions-1

[buffer]: ../mark/src/compile/types/buffer.mts

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[compile-value]: ../mark/src/compile/types/compile-value.mts

[context-compile]: ../mark/src/compile/types/context.mts

[context-tree]: ../mark/src/tree/types/context.mts

[contributing]: ../../CONTRIBUTING.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[extensions-compile]: ../mark/src/compile/types/extensions.mts

[extensions-tree]: ../mark/src/tree/types/extensions.mts

[initialize-result]: ../mark/src/compile/types/initialize-result.mts

[mark-parser]: ../mark-parser/README.md

[mark]: ../mark/README.md

[point]: ../mark/src/parse/interfaces/point.mts

[semver]: https://semver.org

[serialize-node]: ../mark/src/tree/types/serialize-node.mts

[serialize-value]: ../mark/src/compile/types/serialize-value.mts

[take-extension-compile]: ../mark/src/compile/types/take-extension.mts

[take-extension-tree]: ../mark/src/tree/types/take-extension.mts

[token]: ../mark/src/parse/interfaces/token.mts

[types-enterer]: #enterer

[types-exiter]: #exiter

[types-finalize-context-compile]: #finalizecontext

[types-finalize-context-tree]: #finalizecontext-1

[types-options-compile]: #options

[types-options-tree]: #options-1

[typescript]: https://www.typescriptlang.org

[unist]: https://github.com/syntax-tree/unist

[yarn]: https://yarnpkg.com
