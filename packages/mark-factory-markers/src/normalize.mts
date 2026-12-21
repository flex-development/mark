/**
 * @file normalize
 * @module mark-factory-markers/normalize
 */

import type {
  CodeCheck,
  Marker,
  MarkerInfo
} from '@flex-development/mark/parse'

/**
 * Normalize a marker configuration.
 *
 * Marker info objects are returned as-is.\
 * Marker codes and predicates are converted to info objects.
 *
 * @template {MarkerInfo} T
 *  The marker info
 *
 * @this {void}
 *
 * @param {CodeCheck | Marker | MarkerInfo} marker
 *  The marker matcher, code, or info object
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
