# mark-util-character

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark-util-character%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark-util-character.svg)](https://npmjs.com/package/@flex-development/mark-util-character)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark-util-character.svg)](https://www.npmcharts.com/compare/@flex-development/mark-util-character?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark-util-character?cache)](https://bundlephobia.com/package/@flex-development/mark-util-character)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark-util-character)](https://packagephobia.now.sh/result?p=@flex-development/mark-util-character)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mark-util-character)](https://bundlephobia.com/package/@flex-development/mark-util-character)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

[`mark`][mark] utility to handle character codes

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`asciiAlpha(code)`][api-ascii-alpha]
  - [`asciiAlphanumeric(code)`][api-ascii-alphanumeric]
  - [`asciiAtext(code)`][api-ascii-atext]
  - [`asciiControl(code)`][api-ascii-control]
  - [`asciiDigit(code)`][api-ascii-digit]
  - [`asciiHexDigit(code)`][api-ascii-hex-digit]
  - [`asciiLowerAlpha(code)`][api-ascii-lower-alpha]
  - [`asciiPunctuation(code)`][api-ascii-punctuation]
  - [`asciiUpperAlpha(code)`][api-ascii-upper-alpha]
  - [`bom(code)`][api-bom]
  - [`bos(code)`][api-bos]
  - [`byteOrderMark(code)`][api-byte-order-mark]
  - [`checker(test[, serialize])`][api-checker]
  - [`eol(code)`][api-eol]
  - [`eos(code)`][api-eos]
  - [`htab(code)`][api-htab]
  - [`idContinue(code)`][api-id-continue]
  - [`idStart(code)`][api-id-start]
  - [`isCode(value)`][api-is-code]
  - [`isCodePoint(value)`][api-is-code-point]
  - [`isGrapheme(value)`][api-is-grapheme]
  - [`lineEnding(code)`][api-line-ending]
  - [`lineEndingOrWhitespace(code)`][api-line-ending-or-whitespace]
  - [`space(code)`][api-space]
  - [`streamBreak(code)`][api-stream-break]
  - [`unicodeLetter(code)`][api-unicode-letter]
  - [`unicodeLineEnding(code)`][api-unicode-line-ending]
  - [`unicodeMark(code)`][api-unicode-mark]
  - [`unicodeNumber(code)`][api-unicode-number]
  - [`unicodePunctuation(code)`][api-unicode-punctuation]
  - [`unicodeSeparator(code)`][api-unicode-separator]
  - [`unicodeSymbol(code)`][api-unicode-symbol]
  - [`unicodeWhitespace(code)`][api-unicode-whitespace]
  - [`vtab(code)`][api-vtab]
  - [`whitespace(code)`][api-whitespace]
- [Types](#types)
  - [`HorizontalTab`][types-horizontal-tab]
  - [`LineEnding`][types-line-ending]
  - [`Serialize`][types-serialize]
  - [`Space`][types-space]
  - [`Whitespace`][types-whitespace]
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes algorithms for checking whether character codes match certain groups.

## When should I use this?

This package is useful when creating your own [`mark`][mark] parsers, syntax extensions, and utilities.\
Use the provided checks to classify ASCII and Unicode characters, recognize special stream codes, or create your own
regular expression-based checks.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/mark-util-character
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { asciiAlpha } from 'https://esm.sh/@flex-development/mark-util-character'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { asciiAlpha } from 'https://esm.sh/@flex-development/mark-util-character'
</script>
```

## Use

```ts
import {
  asciiAlpha,
  checker,
  eos,
  isCodePoint,
  lineEnding,
  unicodeLetter,
  unicodeLineEnding
} from '@flex-development/mark-util-character'
import type { CodeCheck } from '@flex-development/mark/parse'

/**
 * The ASCII vowel predicate.
 *
 * @const {CodeCheck} vowel
 */
const vowel: CodeCheck = checker(/[aeiou]/i)

console.log(asciiAlpha(0x41)) // true
console.log(unicodeLetter(0x03b1)) // true
console.log(isCodePoint(65.5)) // false
console.log(eos(null)) // true

// normalized lf (codes.lineFeed)
console.log(lineEnding(-4)) // true
console.log(unicodeLineEnding(-4)) // false

console.log(vowel(0x45)) // true
console.log(vowel(0x5a)) // false
```

## API

This package exports the following identifiers:

- [`asciiAlpha`][api-ascii-alpha]
- [`asciiAlphanumeric`][api-ascii-alphanumeric]
- [`asciiAtext`][api-ascii-atext]
- [`asciiControl`][api-ascii-control]
- [`asciiDigit`][api-ascii-digit]
- [`asciiHexDigit`][api-ascii-hex-digit]
- [`asciiLowerAlpha`][api-ascii-lower-alpha]
- [`asciiPunctuation`][api-ascii-punctuation]
- [`asciiUpperAlpha`][api-ascii-upper-alpha]
- [`bom`][api-bom]
- [`bos`][api-bos]
- [`byteOrderMark`][api-byte-order-mark]
- [`checker`][api-checker]
- [`eol`][api-eol]
- [`eos`][api-eos]
- [`htab`][api-htab]
- [`idContinue`][api-id-continue]
- [`idStart`][api-id-start]
- [`isCodePoint`][api-is-code-point]
- [`isCode`][api-is-code]
- [`isGrapheme`][api-is-grapheme]
- [`lineEndingOrWhitespace`][api-line-ending-or-whitespace]
- [`lineEnding`][api-line-ending]
- [`space`][api-space]
- [`streamBreak`][api-stream-break]
- [`unicodeLetter`][api-unicode-letter]
- [`unicodeLineEnding`][api-unicode-line-ending]
- [`unicodeMark`][api-unicode-mark]
- [`unicodeNumber`][api-unicode-number]
- [`unicodePunctuation`][api-unicode-punctuation]
- [`unicodeSeparator`][api-unicode-separator]
- [`unicodeSymbol`][api-unicode-symbol]
- [`unicodeWhitespace`][api-unicode-whitespace]
- [`vtab`][api-vtab]
- [`whitespace`][api-whitespace]

There is no default export.

Checks accept `unknown` so values can be classified without first narrowing them to [`Code`][code].\
The Unicode checks and default regex-based checks operate on Unicode code points.\
Checks such as [`lineEnding`][api-line-ending] and [`whitespace`][api-whitespace] also recognize selected normalized
stream codes.

### `asciiAlpha(code)`

Check whether a character code is an ASCII alpha.

An ***ASCII alpha*** is an ASCII upper alpha or ASCII lower alpha.\
An ***ASCII upper alpha*** is a character in the inclusive range `U+0041` (`A`) to `U+005A` (`Z`).\
An ***ASCII lower alpha*** is a character in the inclusive range `U+0061` (`a`) to `U+007A` (`z`).

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `asciiAlphanumeric(code)`

Check whether a character code is an ASCII alphanumeric (`a` through `z`, case insensitive, or `0` through `9`).

An ***ASCII alphanumeric*** is an ASCII digit (see [`asciiDigit`][api-ascii-digit])
or ASCII alpha (see [`asciiAlpha`][api-ascii-alpha]).

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `asciiAtext(code)`

Check whether a character code is ASCII atext.

***atext*** is an ASCII alphanumeric (see [`asciiAlphanumeric`][api-ascii-alphanumeric]),
or a character in the following inclusive ranges:

- `U+0021` EXCLAMATION MARK (`!`)
- `U+0023` NUMBER SIGN (`#`) to `U+0027` APOSTROPHE (`'`)
- `U+002A` ASTERISK (`*`)
- `U+002B` PLUS SIGN (`+`)
- `U+002D` HYPHEN MINUS (`-`)
- `U+002F` SLASH (`/`)
- `U+003D` EQUALS (`=`)
- `U+003F` QUESTION MARK (`?`)
- `U+005E` CARET (`^`) to `U+0060` GRAVE ACCENT (`` ` ``)
- `U+007B` LEFT CURLY BRACKET (`{`) to `U+007E` TILDE (`~`)

See <https://tools.ietf.org/html/rfc5322> for more info.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `asciiControl(code)`

Check whether a character code is an ASCII control character.

An ***ASCII control*** is a character in the inclusive range `U+0000` NULL (`NUL`) to `U+001F` (`US`),
or `U+007F` (`DEL`).

This check also accepts the normalized stream codes from `codes.carriageReturn` through `codes.virtualSpace`, inclusive.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `asciiDigit(code)`

Check whether a character code is an ASCII digit (`0` through `9`).

An ***ASCII digit*** is a character in the inclusive range `U+0030` (`0`) to `U+0039` (`9`).

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `asciiHexDigit(code)`

Check whether a character code is an ASCII hex digit (`a` through `f`, case insensitive, or `0` through `9`).

An ***ASCII hex digit*** is an ASCII digit (see [`asciiDigit`][api-ascii-digit]),
ASCII upper hex digit, or an ASCII lower hex digit.\
An ***ASCII upper hex digit*** is a character in the inclusive range `U+0041` (`A`) to `U+0046` (`F`).\
An ***ASCII lower hex digit*** is a character in the inclusive range `U+0061` (`a`) to `U+0066` (`f`).

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `asciiLowerAlpha(code)`

Check whether a character code is an ASCII lower alpha.

An ***ASCII lower alpha*** is a character in the inclusive range `U+0061` (`a`) to `U+007A` (`z`).

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `asciiPunctuation(code)`

Check whether a character code is ASCII punctuation.

An ***ASCII punctuation*** is a character in the following inclusive ranges:

- `U+0021` EXCLAMATION MARK (`!`) to `U+002F` SLASH (`/`)
- `U+003A` COLON (`:`) to `U+0040` AT SIGN (`@`)
- `U+005B` LEFT SQUARE BRACKET (`[`) to `U+0060` GRAVE ACCENT (`` ` ``)
- `U+007B` LEFT CURLY BRACKET (`{`) to `U+007E` TILDE (`~`)

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `asciiUpperAlpha(code)`

Check whether a character code is an ASCII upper alpha.

An ***ASCII upper alpha*** is a character
in the inclusive range `U+0041` (`A`) to `U+005A` (`Z`).

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `bom(code)`

Check if `code` is the byte order mark (BOM) code.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`code is typeof codes.bom`) Whether `code` is [`codes.bom`][codes]

### `bos(code)`

Check if `code` is the beginning-of-stream code.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`code is typeof codes.bos`) Whether `code` is [`codes.bos`][codes]

### `byteOrderMark(code)`

Alias for [`bom`][api-bom].

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`code is typeof codes.bom`) Whether `code` is [`codes.bom`][codes]

### `checker(test[, serialize])`

Create a code check from a regular expression.

By default, the check converts a Unicode code point to a string before testing it.\
Other values return `false`.

A custom serializer can be supplied to handle special stream codes
and other values accepted by [`isCode`][api-is-code].

The regular expression's `lastIndex` is reset before each test.

#### Parameters

- `test` (`RegExp` | `string`)
  — the regular expression or regular expression pattern
- `serialize` ([`Serialize`][types-serialize] | `null` | `undefined`, optional)
  — serialize a character code

#### Returns

([`CodeCheck`][code-check]) The code check

### `eol(code)`

Alias for [`lineEnding`][api-line-ending].

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

([`code is LineEnding`][types-line-ending]) Whether `code` is a line ending code

### `eos(code)`

Check if `code` is the end-of-stream code.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`code is typeof codes.eos`) Whether `code` is [`codes.eos`][codes]

### `htab(code)`

Check if `code` is a horizontal tab.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

([`code is HorizontalTab`][types-horizontal-tab]) Whether `code` is a horizontal tab code

### `idContinue(code)`

Check whether a character code can continue an identifier.

Matches `$` and characters with the Unicode `ID_Continue` property.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `idStart(code)`

Check whether a character code can start an identifier.

Matches `$`, `_`, and characters with the Unicode `ID_Start` property.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `isCode(value)`

Check if `value` looks like a character code.

> 👉 **Note**: Does **not** check the validity of code points.\
> To check for valid code points, use [`isCodePoint`][api-is-code-point].

#### Parameters

- `value` (`unknown`)
  — the thing to check

#### Returns

([`value is Code`][code]) Whether `value` is a number or `null`

### `isCodePoint(value)`

Check if `value` is a valid Unicode code point.

Code points are integers in the inclusive range `U+0000` to `U+10FFFF`.

> 👉 **Note**: Includes surrogate code points and excludes special stream codes.\
> It does not check whether a Unicode character is assigned.

#### Parameters

- `value` (`unknown`)
  — the thing to check

#### Returns

([`value is CodePoint`][code-point]) Whether `value` is a valid code point

### `isGrapheme(value)`

Check if `value` looks like a grapheme.

> 👉 **Note**: Does **not** check if the grapheme is readonly, and only validates the representation of a grapheme,
> **not** whether the code points form a single grapheme cluster.

#### Parameters

- `value` (`unknown`)
  — the thing to check

#### Returns

([`value is Grapheme`][grapheme]) Whether `value` is a grapheme representation

### `lineEnding(code)`

Check if `code` is a line ending.

Matches the raw carriage return and line feed code points,
as well as their normalized forms and the normalized CRLF sequence.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

([`code is LineEnding`][types-line-ending]) Whether `code` is a line ending code

### `lineEndingOrWhitespace(code)`

Check if `code` is a line ending or whitespace.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`code is LineEnding | Whitespace`)
Whether `code` is a [line ending][types-line-ending] or [whitespace][types-whitespace] code

### `space(code)`

Check if `code` represents space.

Matches the ASCII space code point and the virtual space code.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

([`code is Space`][types-space]) Whether `code` is a space code

### `streamBreak(code)`

Check if `code` represents a stream break.

The stream break code can be written between chunks to signal separation, or a "pause" in the current stream.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`code is typeof codes.break`) Whether `code` is the stream break code

### `unicodeLetter(code)`

Check whether a character code is a Unicode letter.

A ***Unicode letter*** is a character in one of the following categories:

- `Ll` (Letter, Lowercase)
- `Lm` (Letter, Modifier)
- `Lo` (Letter, Other)
- `Lt` (Letter, Titlecase)
- `Lu` (Letter, Uppercase)

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `unicodeLineEnding(code)`

Check whether a character code is a Unicode line ending.

A ***Unicode line ending*** is one of the following characters:

- `U+000A` LINE FEED (`LF`)
- `U+000B` LINE TABULATION (`VT`)
- `U+000C` FORM FEED (`FF`)
- `U+000D` CARRIAGE RETURN (`CR`)
- `U+0085` NEXT LINE (`NEL`)
- `U+2028` LINE SEPARATOR
- `U+2029` PARAGRAPH SEPARATOR

> 👉 **Note**: This check operates on raw Unicode code points, **not** normalized stream codes.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `unicodeMark(code)`

Check whether a character code is a Unicode mark.

A ***Unicode mark*** is a character in one of the following categories:

- `Mc` (Mark, Spacing Combining)
- `Me` (Mark, Enclosing)
- `Mn` (Mark, Nonspacing)

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `unicodeNumber(code)`

Check whether a character code is a Unicode number.

A ***Unicode number*** is a character in one of the following categories:

- `Nd` (Number, Decimal)
- `Nl` (Number, Letter)
- `No` (Number, Other)

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `unicodePunctuation(code)`

Check whether a character code is Unicode punctuation.

A ***Unicode punctuation*** mark is a character in one of the following
categories:

- `Pc` (Punctuation, Connector)
- `Pd` (Punctuation, Dash)
- `Pe` (Punctuation, Close)
- `Pf` (Punctuation, Final quote)
- `Pi` (Punctuation, Initial quote)
- `Po` (Punctuation, Other)
- `Ps` (Punctuation, Open)

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `unicodeSeparator(code)`

Check whether a character code is a Unicode separator.

A ***Unicode separator*** is a character in one of the following categories:

- `Zl` (Separator, Line)
- `Zp` (Separator, Paragraph)
- `Zs` (Separator, Space)

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `unicodeSymbol(code)`

Check whether a character code is a Unicode symbol.

A ***Unicode symbol*** is a character in one of the following categories:

- `Sc` (Symbol, Currency)
- `Sk` (Symbol, Modifier)
- `Sm` (Symbol, Math)
- `So` (Symbol, Other)

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `unicodeWhitespace(code)`

Check whether a character code is Unicode whitespace.

Matches characters with the Unicode `White_Space` property.

> 👉 **Note**: This check operates on raw Unicode code points, **not** normalized stream codes.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`boolean`) Whether the character code matches

### `vtab(code)`

Check if `code` is a vertical tab.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

(`code is typeof codes.vt`) Whether `code` is [`codes.vt`][codes]

### `whitespace(code)`

Check if `code` is whitespace.

Matches [`space`][api-space], horizontal tabs (raw and normalized), vertical tabs, form feeds, and no-break spaces.

#### Parameters

- `code` (`unknown`)
  — the character code to check

#### Returns

([`code is Whitespace`][types-whitespace]) Whether `code` is a whitespace code

## Types

This package is fully typed with [TypeScript][].

### `HorizontalTab`

Union of [codes][] representing a horizontal tab.

```ts
type HorizontalTab = typeof codes.horizontalTab | typeof codes.ht
```

### `LineEnding`

Union of [codes][] representing a line ending.

```ts
type LineEnding =
  | typeof codes.carriageReturn
  | typeof codes.carriageReturnLineFeed
  | typeof codes.cr
  | typeof codes.lf
  | typeof codes.lineFeed
```

### `Serialize`

Serialize a character code.

#### Parameters

- `code` ([`Code`][code])
  — the character code to serialize

#### Returns

(`string`) The serialized character code

### `Space`

Union of [codes][] representing space.

```ts
type Space = typeof codes.space | typeof codes.virtualSpace
```

### `Whitespace`

Union of [codes][] representing whitespace.

```ts
type Whitespace =
  | Space
  | typeof codes.horizontalTab
  | typeof codes.ht
  | typeof codes.vt
  | typeof codes.ff
  | typeof codes.nbsp
```

## Project

### Version

mark-util-character adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-ascii-alpha]: #asciialphacode

[api-ascii-alphanumeric]: #asciialphanumericcode

[api-ascii-atext]: #asciiatextcode

[api-ascii-control]: #asciicontrolcode

[api-ascii-digit]: #asciidigitcode

[api-ascii-hex-digit]: #asciihexdigitcode

[api-ascii-lower-alpha]: #asciiloweralphacode

[api-ascii-punctuation]: #asciipunctuationcode

[api-ascii-upper-alpha]: #asciiupperalphacode

[api-bom]: #bomcode

[api-bos]: #boscode

[api-byte-order-mark]: #byteordermarkcode

[api-checker]: #checkertest-serialize

[api-eol]: #eolcode

[api-eos]: #eoscode

[api-htab]: #htabcode

[api-id-continue]: #idcontinuecode

[api-id-start]: #idstartcode

[api-is-code-point]: #iscodepointvalue

[api-is-code]: #iscodevalue

[api-is-grapheme]: #isgraphemevalue

[api-line-ending-or-whitespace]: #lineendingorwhitespacecode

[api-line-ending]: #lineendingcode

[api-space]: #spacecode

[api-stream-break]: #streambreakcode

[api-unicode-letter]: #unicodelettercode

[api-unicode-line-ending]: #unicodelineendingcode

[api-unicode-mark]: #unicodemarkcode

[api-unicode-number]: #unicodenumbercode

[api-unicode-punctuation]: #unicodepunctuationcode

[api-unicode-separator]: #unicodeseparatorcode

[api-unicode-symbol]: #unicodesymbolcode

[api-unicode-whitespace]: #unicodewhitespacecode

[api-vtab]: #vtabcode

[api-whitespace]: #whitespacecode

[code-check]: ../mark/src/parse/types/code-check.mts

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[code-point]: ../mark/src/parse/types/code-point.mts

[code]: ../mark/src/parse/types/code.mts

[codes]: ../mark-util-symbol/src/codes.mts

[contributing]: ../../CONTRIBUTING.md

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[grapheme]: ../mark/src/parse/types/grapheme.mts

[mark]: ../../README.md

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[types-horizontal-tab]: #horizontaltab

[types-line-ending]: #lineending

[types-serialize]: #serialize

[types-space]: #space

[types-whitespace]: #whitespace

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
