# mark-util-serialize

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark-util-serialize%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark-util-serialize.svg)](https://npmjs.com/package/@flex-development/mark-util-serialize)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark-util-serialize.svg)](https://www.npmcharts.com/compare/@flex-development/mark-util-serialize?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark-util-serialize?cache)](https://bundlephobia.com/package/@flex-development/mark-util-serialize)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark-util-serialize)](https://packagephobia.now.sh/result?p=@flex-development/mark-util-serialize)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mark-util-serialize)](https://bundlephobia.com/package/@flex-development/mark-util-serialize)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

[`mark`][mark] serialization utilities

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`serializeChunks(chunks[, options])`][api-serialize-chunks]
  - [`sliceChunks(chunks, range)`][api-slice-chunks]
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes utilities to serialize and slice [`mark`][mark] chunks.

## When should I use this?

This package is useful when working with a chunk stream directly,
such as when implementing a tokenizer or extracting source content from token positions.

When working within a tokenizer created by [`mark-parser`][mark-parser],
use the `serializeChunks`, `sliceSerialize`, and `sliceStream` methods of its context as appropriate.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/mark-util-serialize
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { serializeChunks, sliceChunks } from 'https://esm.sh/@flex-development/mark-util-serialize'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { serializeChunks, sliceChunks } from 'https://esm.sh/@flex-development/mark-util-serialize'
</script>
```

## Use

Serialize a list of preprocessed chunks:

```ts
import { serializeChunks } from '@flex-development/mark-util-serialize'
import { codes } from '@flex-development/mark-util-symbol'
import type { Chunk } from '@flex-development/mark/parse'

/**
 * The chunks to serialize.
 *
 * @const {Chunk[]} chunks
 */
const chunks: Chunk[] = [
  'hello',
  codes.horizontalTab,
  codes.virtualSpace,
  [0x65, 0x301],
  codes.lineFeed,
  codes.eos
]

serializeChunks(chunks) // 'hello\té\n'
serializeChunks(chunks, true) // 'hello  é\n'
```

By default, stream break codes are omitted.\
Use the `breaks` option to serialize them to a visible separator:

```ts
import { serializeChunks } from '@flex-development/mark-util-serialize'
import { codes } from '@flex-development/mark-util-symbol'

serializeChunks(['a', codes.break, 'b']) // 'ab'
serializeChunks(['a', codes.break, 'b'], { breaks: true }) // 'a b'
serializeChunks(['a', codes.break, 'b'], { breaks: '|' }) // 'a|b'
```

Extract and serialize a range spanning multiple chunks:

```ts
import type { Chunk, Position } from '@flex-development/mark/parse'
import {
  serializeChunks,
  sliceChunks
} from '@flex-development/mark-util-serialize'

/**
 * The chunk stream.
 *
 * @const {Chunk[]} chunks
 */
const chunks: Chunk[] = ['ab', [0x65, 0x301], 'cd']

/**
 * The position in the chunk stream.
 *
 * @const {Position} range
 */
const range: Position = {
  start: {
    line: 1,
    column: 2,
    offset: 1,
    _index: 0,
    _bufferIndex: 1,
    _graphIndex: -1
  },
  end: {
    line: 1,
    column: 6,
    offset: 5,
    _index: 2,
    _bufferIndex: 1,
    _graphIndex: -1
  }
}

/**
 * The chunks spanning `range`.
 *
 * @const {Chunk[]} slice
 */
const slice: Chunk[] = sliceChunks(chunks, range)

// slice: ['b', [0x65, 0x301], 'c']
serializeChunks(slice) // 'béc'
```

## API

This package exports the identifiers [`serializeChunks`][api-serialize-chunks] and [`sliceChunks`][api-slice-chunks].\
There is no default export.

### `serializeChunks(chunks[, options])`

Serialize a list of chunks to a string.

String chunks are preserved as-is.\
Grapheme chunks, as well as numeric chunks representing Unicode code points,
are converted to their corresponding strings.

Normalized line endings are restored.\
The `bos`, `empty`, and `eos` codes are omitted.

By default, normalized horizontal tabs are serialized to tab characters,
and their associated virtual spaces are omitted.\
A run of virtual spaces without an immediately preceding normalized horizontal tab
in the slice is serialized to spaces.\
Set `options` or `options.expandTabs` to `true` to serialize normalized horizontal tabs
and their virtual spaces to spaces instead.

The `breaks` option controls serialization of stream break codes:

- `false` / `undefined` (default): serialize to an empty string
- `true`: serialize to a space
- `string`: serialize to the specified string
- `null`: fall back to normal chunk serialization

The `break` option specifies the predicate used to identify stream breaks.\
It defaults to the `streamBreak` predicate from [`mark-util-character`][mark-util-character].\
Stream break predicates are only called on character code chunks that have not already been handled as normalized
line endings, whitespace, or other built-in sentinels.\
It is not called when `breaks` is `null`.

#### Parameters

- `chunks` ([`Chunk[]`][chunk])
  — the chunks to serialize
- `options` ([`SerializeOptions`][serialize-options] | `boolean` | `null` | `undefined`, optional)
  — the serialization options or whether to expand tabs

#### Returns

(`string`) The serialized `chunks`

#### Throws

(`RangeError`) If an invalid Unicode code point is being serialized.\
For example, setting `breaks` to `null` and serializing `codes.break` throws because the default stream break code
is not a Unicode code point

### `sliceChunks(chunks, range)`

Get the chunks spanning a token (or location).

The start of the range is inclusive, and the end is exclusive.\
Both places must refer to the supplied chunk stream.

Numeric chunks are addressed by `_index` only.\
String chunks are addressed by `_index` and `_bufferIndex`.\
Grapheme chunks are addressed by `_index` and `_graphIndex`.

The `_index` field of each place addresses a chunk.\
Within a string chunk, `_bufferIndex` is a UTF-16 code unit index.\
Within a grapheme chunk, `_graphIndex` is a code point index.\
At the start of a grapheme or string chunk,
both internal indices may be `-1` before the applicable index is initialized.\
An uninitialized chunk-relative index and an index of `0` address the same location at that boundary.

A string chunk is sliced when the range starts or ends within it.\
A sliced grapheme containing only one code point is returned as a numeric
chunk rather than a grapheme chunk.

An empty array is returned when `chunks` is empty.\
An array containing an empty string is returned when `range` is empty, but `chunks` is not.

#### Parameters

- `chunks` ([`Chunk[]`][chunk])
  — the slice of chunks
- `range` ([`Position`][position])
  — the position in stream

#### Returns

([`Chunk[]`][chunk]) The list of chunks spanning `range`

## Types

This package is fully typed with [TypeScript][].\
It exports no additional types.

## Project

### Version

mark-util-serialize adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-serialize-chunks]: #serializechunkschunks-options

[api-slice-chunks]: #slicechunkschunks-range

[chunk]: ../mark/src/parse/types/chunk.mts

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[mark-parser]: ../mark-parser/README.md

[mark-util-character]: ../mark-util-character/README.md

[mark]: ../../README.md

[position]: ../mark/src/parse/interfaces/position.mts

[semver]: https://semver.org

[serialize-options]: ../mark/src/parse/interfaces/serialize-options.mts

[sponsor]: https://github.com/sponsors/flex-development

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
