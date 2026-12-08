declare namespace TextTypingAnimation {
  interface Options {
    /** Repeat all steps: `true` forever, or a number of runs. Default: `false`. */
    repeat?: boolean | number;
    /** Start running steps immediately. Default: `true`. */
    start?: boolean;
  }

  interface GoStep {
    /** Text to type. Use `\n` for a line break. */
    text: string;
    /** Milliseconds per frame. Default: `100`. */
    delay?: number;
    /** Total milliseconds for this step (overrides `delay`). */
    duration?: number;
    /** Append to the current text instead of replacing it. Default: `false`. */
    append?: boolean;
  }

  interface BackStep {
    /** Text to erase from the end. Defaults to all current text. */
    text?: string;
    /** Milliseconds per frame. Default: `100`. */
    delay?: number;
    /** Total milliseconds for this step (overrides `delay`). */
    duration?: number;
  }

  interface Target {
    innerHTML: string;
  }
}

declare class TextTypingAnimation {
  constructor(element: TextTypingAnimation.Target, options?: TextTypingAnimation.Options);
  /** Plain text currently shown in the element. */
  text: string;
  go(step: TextTypingAnimation.GoStep | string): this;
  back(step?: TextTypingAnimation.BackStep | string): this;
  delay(ms: number): this;
  clear(duration?: number): this;
  start(): void;
  stop(): void;
  pause(): void;
  restart(): void;
}

export = TextTypingAnimation;
