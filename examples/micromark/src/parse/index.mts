/**
 * @file Entry Point - Package
 * @module examples/micromark
 */

export { default as extension } from './extensions/markdown.mts'
export * from './initialize/index.mts'
export type * from './interfaces/index.mts'
export { default as parse } from './parse.mts'
export { default as postprocess } from './postprocess.mts'
export type * from './types/index.mts'
