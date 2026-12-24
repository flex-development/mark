# mark-util-decode

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark-util-decode%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark-util-decode.svg)](https://npmjs.com/package/@flex-development/mark-util-decode)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark-util-decode.svg)](https://www.npmcharts.com/compare/@flex-development/mark-util-decode?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark-util-decode?cache)](https://bundlephobia.com/package/@flex-development/mark-util-decode)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark-util-decode)](https://packagephobia.now.sh/result?p=@flex-development/mark-util-decode)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mark-util-decode)](https://bundlephobia.com/package/@flex-development/mark-util-decode)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

[`mark`][mark] utility to decode chunks

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`decode<T>(value[, encoding])`][api-decode]
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes a utility to decode file-like objects and byte arrays into [`mark`][mark] chunks.\
It also normalizes empty strings to the empty chunk code and accepts collections of chunks, files, and values.

## When should I use this?

This package is useful when preparing input for a [`mark`][mark]-compatible parser
or implementing a preprocessor that accepts strings, byte arrays, or file-like objects.

Use it to normalize input into chunks without performing character segmentation or tokenization.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/mark-util-decode
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { decode } from 'https://esm.sh/@flex-development/mark-util-decode'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { decode } from 'https://esm.sh/@flex-development/mark-util-decode'
</script>
```

## Use

Decode bytes, file-like objects, existing character codes, and empty input:

```ts
import { decode } from '@flex-development/mark-util-decode'

/**
 * The UTF-16LE encoded bytes.
 *
 * @const {Uint8Array} bytes
 */
const bytes: Uint8Array = new Uint8Array([0x41, 0x00, 0x42, 0x00])

console.log(decode(bytes, 'utf-16le')) // 'AB'
console.log(decode({ value: 'hello' })) // 'hello'
console.log(decode(65)) // 65
console.log(decode('')) // -999 (codes.empty)
```

Decode a list of inputs:

```ts
import { decode } from '@flex-development/mark-util-decode'
import { chars, codes } from '@flex-development/mark-util-symbol'
import type {
  Chunk,
  FileLike,
  Value
} from '@flex-development/mark/parse'

/**
 * The UTF-16LE encoded bytes.
 *
 * @const {Uint8Array} bytes
 */
const bytes: Uint8Array = new Uint8Array([0x41, 0x00, 0x42, 0x00])

/**
 * The inputs to decode.
 *
 * @const {(Chunk | FileLike | Value)[]} chunks
 */
const chunks: (Chunk | FileLike | Value)[] = [
  bytes,
  { value: 'hello' },
  chars.empty,
  codes.eos
]

/**
 * The decoded chunks.
 *
 * @const {Chunk[]} decoded
 */
const decoded: Chunk[] = decode(chunks, 'utf-16le')

console.log(decoded) // ['AB', 'hello', -999, null]
console.log(decoded === chunks) // true
```

## API

This package exports the identifier [`decode`][api-decode].\
The default export is `decode`.

### `decode<T>(value[, encoding])`

Decode a chunk, file, value, or list.

- Character codes, including the end-of-stream code, are returned unchanged
- Grapheme clusters retain their code points
- Byte arrays are decoded using [`TextDecoder`][text-decoder]
- File-like objects are decoded from their `value` property
- Empty strings, including empty decoded byte arrays, are normalized to `codes.empty`
- Arrays and sets are decoded item by item.\
  Each byte array is decoded independently using the specified `encoding`

> 👉 **Note**: Unfrozen input arrays are mutated and returned.\
> Sets and frozen arrays are decoded into new arrays.

#### Overloads

```ts
function decode(this: void, chunk: '' | typeof codes.empty): typeof codes.empty
```

```ts
function decode<T extends Code>(this: void, chunk: T): T
```

```ts
function decode<T extends string | typeof codes.empty>(
  this: void,
  chunk: FileLike | Value,
  encoding?: Encoding | null | undefined
): T
```

```ts
function decode<T extends Chunk>(
  this: void,
  chunk: Chunk | FileLike | Value,
  encoding?: Encoding | null | undefined
): T
```

```ts
function decode<T extends Code>(this: void, chunks: List<T>): T[]
```

```ts
function decode<T extends string | typeof codes.empty>(
  this: void,
  chunks: List<FileLike | Value>,
  encoding?: Encoding | null | undefined
): T[]
```

```ts
function decode<T extends Chunk>(
  this: void,
  chunks: List<Chunk | FileLike | Value>,
  encoding?: Encoding | null | undefined
): T[]
```

```ts
function decode(
  this: void,
  value: Chunk | FileLike | List<Chunk | FileLike | Value> | Value,
  encoding?: Encoding | null | undefined
): Chunk | Chunk[]
```

#### Type Parameters

- `T` ([`Chunk`][chunk])
  — the decoded chunk type, subject to the selected overload

#### Parameters

- `value` ([`Chunk`][chunk] | [`FileLike`][file-like] | [`List<Chunk | FileLike | Value>`][list] | [`Value`][value])
  — the chunk, file, buffer, or list to decode
- `encoding` ([`Encoding`][encoding] | `null` | `undefined`, optional)
  — the character encoding to use when decoding a `Uint8Array`
  - **default**: `utf8`

#### Returns

(`Chunk | Chunk[]`) The decoded chunk or list of chunks

#### Throws

Errors from `TextDecoder` are propagated to the caller,
such as errors for unsupported encoding labels when decoding byte arrays.

Decoding a list is not streaming decoding: a multibyte character split across separate byte arrays is not reconstructed.

## Types

This package is fully typed with [TypeScript][].\
It exports no additional types.

## Project

### Version

mark-util-decode adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-decode]: #decodetvalue-encoding

[chunk]: ../mark/src/parse/types/chunk.mts

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[contributing]: ../../CONTRIBUTING.md

[encoding]: ../mark/src/parse/types/encoding.mts

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[file-like]: ../mark/src/parse/interfaces/file-like.mts

[list]: ../mark/src/core/types/list.mts

[mark]: ../../README.md

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[text-decoder]: https://developer.mozilla.org/docs/Web/API/TextDecoder

[typescript]: https://www.typescriptlang.org

[value]: ../mark/src/parse/types/value.mts

[yarn]: https://yarnpkg.com
