# mark-record-escapes

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark-record-escapes%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark-record-escapes.svg)](https://npmjs.com/package/@flex-development/mark-record-escapes)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark-record-escapes.svg)](https://www.npmcharts.com/compare/@flex-development/mark-record-escapes?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark-record-escapes?cache)](https://bundlephobia.com/package/@flex-development/mark-record-escapes)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark-record-escapes)](https://packagephobia.now.sh/result?p=@flex-development/mark-record-escapes)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mark-record-escapes)](https://bundlephobia.com/package/@flex-development/mark-record-escapes)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

[`mark`][mark] constructs to parse escape sequences

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`escapes`][api-escapes]
  - [`characterEscape`][api-character-escape]
  - [`hexEscape`][api-hex-escape]
  - [`nulEscape`][api-nul-escape]
  - [`unicodeEscape`][api-unicode-escape]
  - [Examples](#examples)
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes constructs to tokenize character, hexadecimal, NUL, and Unicode escape sequences,
along with a construct record that combines them.

The hexadecimal and Unicode constructs also recognize malformed escape sequences
so parsers can recover from incomplete input.

## When should I use this?

Use this package when implementing constructs that recognize backslash escapes,
such as string literals or patterns.

These constructs recognize escape sequence syntax;
they do not decode escape sequences or enforce the escape rules of a particular language.\
Use individual constructs when only certain forms of escape sequences are supported by your grammar.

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

Use the escape sequence construct record with [`mark-parser`][mark-parser] to tokenize escape sequences:

```ts
import { createTokenizer, initialize } from '@flex-development/mark-parser'
import escapes from '@flex-development/mark-record-escapes'
import { codes, ev, tt } from '@flex-development/mark-util-symbol'
import type { Event, TokenizeContext } from '@flex-development/mark/parse'

/**
 * The tokenization context.
 *
 * @const {TokenizeContext} context
 */
const context: TokenizeContext = createTokenizer(initialize(escapes))

/**
 * The list of events.
 *
 * @const {Event[]} events
 */
const events: Event[] = context.write([String.raw`\x41 \u12`, codes.eos])

// print only the outer hexadecimal and unicode escape tokens.
for (const [event, token, self] of events) {
  if (
    event === ev.exit &&
    (token.type === tt.hexEscape || token.type === tt.unicodeEscape)
  ) {
    console.log(
      token.type,
      self.sliceSerialize(token),
      token.malformed === true
    )
  }
}

// hexEscape \x41 false
// unicodeEscape \u12 true
```

The initializer consumes character codes that do not match any of the constructs without producing events for them.\
The example prints only the outer hexadecimal and Unicode escape tokens.

## API

This package exports the following identifiers:

- [`characterEscape`][api-character-escape]
- [`escapes`][api-escapes]
- [`hexEscape`][api-hex-escape]
- [`nulEscape`][api-nul-escape]
- [`unicodeEscape`][api-unicode-escape]

The default export is `escapes`.\
Constructs use the shared token types defined by [`mark-util-symbol`][mark-util-symbol].

### `escapes`

([`ConstructRecord`][construct-record]) The escape sequence construct record.

Maps [`codes.backslash`][codes] to the following constructs, in order:

1. [`nulEscape`][api-nul-escape]
2. [`hexEscape`][api-hex-escape]
3. [`unicodeEscape`][api-unicode-escape]
4. [`characterEscape`][api-character-escape]

Specific escape sequence constructs (e.g. `hexEscape`) take precedence over `characterEscape`,
the general character escape sequence construct.\
A trailing backslash without a following character code is not recognized as an escape sequence.

### `characterEscape`

([`NamedConstruct`][named-construct]) The character escape sequence construct.

Matches a backslash followed by any character code other than end of stream.\
The construct does not restrict which other character codes may be escaped.

Emits a `characterEscape` token containing:

- `escapeMarker`: the backslash
- `characterEscapeValue`: the escaped character

### `hexEscape`

([`NamedConstruct`][named-construct]) The hexadecimal escape sequence construct.

Matches `\x` followed by exactly two (`2`) ASCII hexadecimal digits.

If fewer than two hexadecimal digits follow the prefix, only the available digits are captured.\
The escape token, and value token if present, are marked as `malformed`.\
The first nonmatching code is not consumed.

Emits a `hexEscape` token containing:

- `characterEscape`: the `\x` prefix, containing the `escapeMarker` and `characterEscapeValue` tokens
- `hexEscapeValue`: the hexadecimal digits, when present

### `nulEscape`

([`NamedConstruct`][named-construct]) The `nul` escape sequence construct.

Matches `\0` when it is not immediately followed by an ASCII digit.

When using the default escape sequence construct record,
a sequence such as `\01` falls back to the general character escape sequence construct,
which captures `\0` and leaves `1` unconsumed.

Emits a `nulEscape` token containing:

- `escapeMarker`: the backslash
- `nulEscapeValue`: the zero

### `unicodeEscape`

([`NamedConstruct`][named-construct]) The Unicode escape sequence construct.

Matches `\u` followed by exactly four (`4`) ASCII hexadecimal digits.

If fewer than four hexadecimal digits follow the prefix, only the available digits are captured.\
The escape token, and value token if present, are marked as `malformed`.\
The first nonmatching code is not consumed.

Emits a `unicodeEscape` token containing:

- `characterEscape`: the `\u` prefix, containing the `escapeMarker` and `characterEscapeValue` tokens
- `unicodeEscapeValue`: the hexadecimal digits, when present

> 👉 **Note**: Braced escapes (e.g. `\u{1F680}`) are not supported.\
> This construct captures the `\u` prefix as a malformed escape in that case.

### Examples

The following examples use the [complete construct record][api-escapes].\
The token column shows the outermost token produced at the initial backslash.

| Input    | Token             | Captured | Malformed |
| :------- | :---------------- | :------- | :-------- |
| `\n`     | `characterEscape` | `\n`     | No        |
| `\💡`    | `characterEscape` | `\💡`    | No        |
| `\0`     | `nulEscape`       | `\0`     | No        |
| `\01`    | `characterEscape` | `\0`     | No        |
| `\x41`   | `hexEscape`       | `\x41`   | No        |
| `\xG`    | `hexEscape`       | `\x`     | Yes       |
| `\xF!`   | `hexEscape`       | `\xF`    | Yes       |
| `\u0041` | `unicodeEscape`   | `\u0041` | No        |
| `\u12!`  | `unicodeEscape`   | `\u12`   | Yes       |
| `\u{41}` | `unicodeEscape`   | `\u`     | Yes       |

## Types

This package is fully typed with [TypeScript][].\
It exports no additional types.\
If your parser registers token types on [`TokenTypeMap`][token-type-map],
include the token types emitted by the escape constructs you use.\
If your parser registers construct names on [`ConstructNameMap`][construct-name-map],
include the names of the escape constructs you use.

## Project

### Version

mark-record-escapes adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-character-escape]: #characterescape

[api-escapes]: #escapes

[api-hex-escape]: #hexescape

[api-nul-escape]: #nulescape

[api-unicode-escape]: #unicodeescape

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[codes]: ../mark-util-symbol/src/codes.mts

[construct-name-map]: ../mark/src/parse/interfaces/construct-name-map.mts

[construct-record]: ../mark/src/parse/interfaces/construct-record.mts

[contributing]: ../../CONTRIBUTING.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[mark-parser]: ../mark-parser/README.md

[mark-util-symbol]: ../mark-util-symbol/README.md

[mark]: ../../README.md

[named-construct]: ../mark/src/parse/interfaces/named-construct.mts

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[token-type-map]: ../mark/src/parse/interfaces/token-type-map.mts

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
