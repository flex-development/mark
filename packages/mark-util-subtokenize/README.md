# mark-util-subtokenize

[![github release](https://img.shields.io/github/v/release/flex-development/mark.svg?include_prereleases\&sort=date\&filter=mark-util-subtokenize%40*)](https://github.com/flex-development/mark/releases/latest)
[![npm](https://img.shields.io/npm/v/@flex-development/mark-util-subtokenize.svg)](https://npmjs.com/package/@flex-development/mark-util-subtokenize)
[![npm downloads](https://img.shields.io/npm/dm/@flex-development/mark-util-subtokenize.svg)](https://www.npmcharts.com/compare/@flex-development/mark-util-subtokenize?interval=30)
[![minified bundle size](https://badgen.net/bundlephobia/min/@flex-development/mark-util-subtokenize?cache)](https://bundlephobia.com/package/@flex-development/mark-util-subtokenize)
[![install size](https://packagephobia.now.sh/badge?p=@flex-development/mark-util-subtokenize)](https://packagephobia.now.sh/result?p=@flex-development/mark-util-subtokenize)
[![tree shaking support](https://badgen.net/bundlephobia/tree-shaking/@flex-development/mark-util-subtokenize)](https://bundlephobia.com/package/@flex-development/mark-util-subtokenize)
[![module type: esm](https://img.shields.io/badge/module%20type-esm-brightgreen)](https://github.com/voxpelli/badges-cjs-esm)
[![license](https://img.shields.io/github/license/flex-development/mark)](LICENSE.md)

[`mark`][mark] utility to tokenize subtokens

## Contents

- [What is this?](#what-is-this)
- [When should I use this?](#when-should-i-use-this)
- [Install](#install)
- [Use](#use)
- [API](#api)
  - [`subtokenize(events)`][api-subtokenize]
  - [`subcontent(events, eventIndex)`][api-subcontent]
- [Types](#types)
- [Project](#project)
  - [Version](#version)
  - [Contribute](#contribute)
  - [Sponsor](#sponsor)

## What is this?

This package exposes utilities to tokenize embedded content in a [`mark`][mark] event stream.

Chunk tokens that represent embedded content are replaced with events produced by a child tokenizer.

## When should I use this?

This package is useful when implementing parsers that delegate tokenization to different content-level tokenizers,
such as a comment parser that supports embedded markdown or a markdown parser that distinguishes document, flow,
and text content.

Use these utilities during postprocessing, after the parent tokenizer has produced its events
and before passing them to a compiler.

## Install

This package is [ESM only][esm].

In Node.js with [yarn][]:

```sh
yarn add @flex-development/mark-util-subtokenize
```

<blockquote>
  <small>
    See <a href='https://yarnpkg.com/protocol/git'>Git - Protocols | Yarn</a>
    &nbsp;for details regarding installing from Git.
  </small>
</blockquote>

In Deno with [`esm.sh`][esmsh]:

```ts
import { subcontent, subtokenize } from 'https://esm.sh/@flex-development/mark-util-subtokenize'
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import { subcontent, subtokenize } from 'https://esm.sh/@flex-development/mark-util-subtokenize'
</script>
```

## Use

Repeatedly tokenize embedded content during postprocessing:

```ts
import { subtokenize } from '@flex-development/mark-util-subtokenize'
import type { Event } from '@flex-development/mark/parse'

/**
 * Postprocess events.
 *
 * @this {void}
 *
 * @param {Event[]} events
 *  The current list of events
 * @return {Event[]}
 *  The list of changed events
 */
function postprocess(this: void, events: Event[]): Event[] {
  while (!subtokenize(events)); // tokenize subtokens.
  return events
}
```

For example, a comment parser like [`docmark`][docmark] can use linked `chunkComment` tokens to represent comment
content that spans multiple lines.\
Other tokens, such as `commentLinePrefix` tokens, remain in the event stream while the embedded content is tokenized.

Use [`subcontent`][api-subcontent] directly to process a particular chunk token
and its linked tokens instead of scanning the event stream.

## API

This package exports the identifiers [`subtokenize`][api-subtokenize] and [`subcontent`][api-subcontent].\
There is no default export.

### `subtokenize(events)`

Tokenize embedded content.

Some tokens declare a [`ContentType`][content-type].\
These tokens do not contain fully parsed content themselves.
Tokens with a `chunk*` (i.e. `chunkMarkdown`, `chunkDocument`, `chunkFlow`) type and `contentType` act as containers
for another tokenizer.

For example:

```txt
comment
└─ chunkComment
```

A `chunkComment` token may contain embedded syntax.\
This function replaces those chunk tokens with the events produced by their child tokenizer.

Linked chunks are handled as one logical stream, but child events are spliced back into the same positions
as the original chunk tokens.\
This preserves surrounding events such as ones for `commentLinePrefix`.

Tokens with unregistered content types are skipped.

> 👉 **Note**: Mutates `events`.

#### Parameters

- `events` ([`Event[]`][event])
  — the current list of events

#### Returns

(`boolean`) Whether no subtokens (embedded content) were found

### `subcontent(events, eventIndex)`

Tokenize embedded content for a chunk token and any tokens linked to it.

The algorithm has three phases:

1. Feed linked chunk tokens to a child tokenizer
2. Determine which child events belong to each linked token
3. Replace `chunk*` events with their corresponding child events

Chunk tokens must occur as adjacent `enter` and `exit` event pairs.\
Their `type` must match the expression `/^chunk[\dA-Z]/`.\
Linked chunk tokens must occur in source order and belong to the same parent chunk stream.

By default, linked chunks on the same line must be contiguous.\
When excluding content within a line, a new linked chain must be started after the excluded content.\
Gaps at boundaries, such as excluded line prefixes, are accounted for by defining the child tokenizer's skip points.

Chunks with an attached tokenizer are assumed to have already been written to the child tokenizer.

> 👉 **Note**: Mutates `events`.\
> The child tokenizer's event list is cleared after its events are reconciled into the parent event stream.

#### Parameters

- `events` ([`Event[]`][event])
  — the parent event stream
- `eventIndex` (`number`)
  — the index of the `enter` event for the first chunk token

#### Returns

(`undefined`) Nothing

## Types

This package is fully typed with [TypeScript][].\
It exports no additional types.

## Project

### Version

mark-util-subtokenize adheres to [semver][].

### Contribute

See [`CONTRIBUTING.md`][contributing].

This project has a [code of conduct][code-of-conduct].\
By interacting with this repository, organization, or community you agree to abide by its terms.

### Sponsor

Small primitives power larger systems.\
Support long term stability by [sponsoring Flex Development][sponsor].

[api-subcontent]: #subcontentevents-eventindex

[api-subtokenize]: #subtokenizeevents

[code-of-conduct]: ../../CODE_OF_CONDUCT.md

[content-type]: ../mark/src/parse/types/content-type.mts

[contributing]: ../../CONTRIBUTING.md

[docmark]: https://github.com/flex-development/docmark

[esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[esmsh]: https://esm.sh

[event]: ../mark/src/parse/types/event.mts

[mark]: ../../README.md

[semver]: https://semver.org

[sponsor]: https://github.com/sponsors/flex-development

[typescript]: https://www.typescriptlang.org

[yarn]: https://yarnpkg.com
