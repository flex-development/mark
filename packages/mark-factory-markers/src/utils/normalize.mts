/**
 * @file Utilities - normalize
 * @module mark-factory-markers/utils/normalize
 */

import type {
  CodeCheck,
  Marker,
  MarkerInfo
} from '@flex-development/mark/parse'

/**
 * Normalize a marker configuration.
 *
 * @template {MarkerInfo} T
 *  The marker info
 *
 * @this {void}
 *
 * @param {CodeCheck | Marker | MarkerInfo} marker
 *  The marker matcher, info object, or code
 * @return {T}
 *  The marker info object
 */
function normalize<T extends MarkerInfo>(
  this: void,
  marker: CodeCheck | Marker | T
): T {
  return typeof marker === 'object' ? marker : { code: marker } as T
}

export default normalize
