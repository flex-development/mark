/**
 * @file Fixtures - markdown
 * @module examples/docmark/fixtures/extensions/markdown
 */

import { factoryBlockComment } from '@flex-development/docmark-factory-block'
import { codes, constants, tt } from '@flex-development/docmark-util-symbol'
import type { NormalizedExtension } from '@flex-development/docmark-util-types'

/**
 * The markdown comments syntax extension.
 *
 * @see {@linkcode NormalizedExtension}
 *
 * @const {NormalizedExtension} markdown
 */
const markdown: NormalizedExtension = {
  [constants.contentTypeComments]: {
    [codes.lessThan]: [
      factoryBlockComment({
        markers: {
          closer: [
            { code: codes.hyphenMinus, type: tt.commentMarker },
            { code: codes.hyphenMinus, type: tt.commentMarker },
            { code: codes.greaterThan, type: tt.commentMarker }
          ],
          opener: [
            { code: codes.lessThan, type: tt.commentMarker },
            { code: codes.exclamationMark, type: tt.commentMarker },
            { code: codes.hyphenMinus, type: tt.commentMarker },
            { code: codes.hyphenMinus, type: tt.commentMarker }
          ]
        }
      })
    ]
  }
}

export default markdown
