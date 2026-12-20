declare global {
  interface NumberConstructor {
    /**
     * Check if `value` is an integer.
     *
     * @param {unknown} value
     *  The value to check
     * @return {value is number}
     *  `true` if `value` is an integer, `false` otherwise
     */
    isInteger(value: unknown): value is number
  }
}

export {}
