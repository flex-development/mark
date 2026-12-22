/**
 * @file Interfaces - CompileContext
 * @module mark/compile/interfaces/CompileContext
 */

import type {
  Buffer,
  Compile,
  CompileData,
  CompileResult,
  CompileResultMap,
  CompileValue,
  CompileValueMap,
  Config,
  Enter,
  Exit,
  Resume,
  StackedToken
} from '@flex-development/mark/compile'
import type {
  Event,
  Point,
  SliceSerialize,
  Token
} from '@flex-development/mark/parse'

/**
 * The base event compilation context.
 *
 * Event compilation consumes the {@linkcode Event}s of a parser to produce a
 * single {@linkcode CompileResult}.
 *
 * During compilation, event handlers orchestrate {@linkcode CompileValue}
 * creation, {@linkcode enter} those values onto the {@linkcode stack}, and
 * {@linkcode exit} them later.
 *
 * The compilation {@linkcode config} defines how {@linkcode Token} types map to
 * compilation behavior. It also defines hooks for preprocessing events,
 * postprocessing the compilation result, and applying transforms.
 *
 * The compile context itself is both result and value agnostic.\
 * Results and intermediate values may be syntax trees, strings, regular
 * expressions, or any other value.
 *
 * Both {@linkcode CompileResultMap} and {@linkcode CompileValueMap} can be
 * augmented to support libraries that produce custom values and results.
 */
interface CompileContext {
  /**
   * Start capturing output into a temporary compilation value.
   *
   * Captured values can later be serialized with {@linkcode resume}.
   *
   * @see {@linkcode Buffer}
   */
  buffer: Buffer

  /**
   * Turn parser events into a compilation result.
   *
   * @see {@linkcode Compile}
   */
  compile: Compile

  /**
   * The compilation configuration.
   *
   * @see {@linkcode Config}
   */
  config: Config

  /**
   * The registry of data tracked during compilation.
   *
   * @see {@linkcode CompileData}
   */
  data: CompileData

  /**
   * Enter a compilation value.
   *
   * @see {@linkcode Enter}
   */
  enter: Enter

  /**
   * Exit a compilation value.
   *
   * @see {@linkcode Exit}
   */
  exit: Exit

  /**
   * The point before the first character in the content.
   *
   * @see {@linkcode Point}
   */
  from: Point

  /**
   * Stop {@linkcode buffer}ing and serialize the captured value.
   *
   * @see {@linkcode Resume}
   */
  resume: Resume

  /**
   * Serialize the chunks spanning the specified range.
   *
   * During event handling, this method is provided by the tokenization context
   * associated with the current event.\
   * Before event handling begins, or when there are no events to handle,
   * an empty string is returned.
   *
   * @see {@linkcode SliceSerialize}
   */
  sliceSerialize: SliceSerialize

  /**
   * The stack of compilation values.
   *
   * When a value is entered it is pushed onto the stack.\
   * When a value is exited t is removed from the stack.\
   * Most compilers use the stack to track parent-child relationships between
   * compilation values.
   *
   * @see {@linkcode CompileValue}
   */
  stack: CompileValue[]

  /**
   * The stack of open tokens and their associated error handlers.
   *
   * @see {@linkcode StackedToken}
   */
  tokenStack: StackedToken[]
}

export type { CompileContext as default }
