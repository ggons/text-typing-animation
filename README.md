# text-typing-animation

A small typing-effect library that types **Korean (Hangul) jamo by jamo**, the way it looks on a real keyboard.

```
ㅎ → 하 → 한 → 한ㄱ → 한그 → 한글
```

English and other text works too. Steps are chained: type, erase, wait, clear, repeat.

## Install

### npm

```bash
npm install text-typing-animation
```

```javascript
const TextTypingAnimation = require('text-typing-animation');
// or
import TextTypingAnimation from 'text-typing-animation';
```

TypeScript types are included.

### Browser

```html
<script src="https://unpkg.com/text-typing-animation"></script>
<script>
  var tta = new TextTypingAnimation(document.getElementById('target'));
</script>
```

The package can be imported in Node and server-rendered apps (Next.js, Nuxt and so on). It only needs the DOM when an animation runs.

## Usage

```javascript
const tta = new TextTypingAnimation(element, options);
```

### Options

- `repeat` – (Boolean | Number) `true` repeats forever; a number runs the steps that many times. Default: `false`.
- `start` – (Boolean) Start running immediately. Default: `true`.

## API

Every step method returns the instance, so steps can be chained. Steps can also be added after the earlier ones have finished.

### go(text | { text, [delay], [duration], [append] })

- `text` – (String) Text to type. Use `\n` for a line break.
- `delay` – (Number) Milliseconds per frame. Default: `100`.
- `duration` – (Number) Total milliseconds for the step. Overrides `delay`.
- `append` – (Boolean) Add to the current text instead of replacing it. Default: `false`.

### back([text | { text, [delay], [duration] }])

Erases text from the end, jamo by jamo.

- `text` – (String) Text to erase. If omitted, erases everything.
- `delay` – (Number) Milliseconds per frame. Default: `100`.
- `duration` – (Number) Total milliseconds for the step. Overrides `delay`.

### delay(ms)

Waits before the next step.

### clear([duration])

Clears the text. With `duration`, it erases with an animation over that many milliseconds.

### start() / stop() / pause() / restart()

- `start()` – Starts the queue (use with `{ start: false }`).
- `stop()` – Stops and rewinds to the first step.
- `pause()` – Pauses typing and waiting.
- `restart()` – Resumes after `pause()`.

### text

The plain text currently shown.

## Example

```javascript
const tta = new TextTypingAnimation(document.getElementById('tta'), { repeat: true });

tta
  .go({ text: '안녕하세요!', duration: 800 })
  .go({ text: '\nText Typing Animation', delay: 80, append: true })
  .delay(1500)
  .back({ text: 'Typing Animation', delay: 60 })
  .clear(500);
```

Text is always inserted as plain text. HTML in `text` is escaped, so it is safe to pass user input.

## Changelog

### 0.3.0

- Fixed: importing the package in Node or during server-side rendering threw `ReferenceError: window is not defined`.
- Fixed: steps added after the queue had finished never ran.
- Fixed: `back('text')` with a string and `back()` with no argument did nothing.
- Fixed: `delay()` and `clear()` created a global `obj` variable.
- Fixed: an empty `go('')` froze every step after it.
- Fixed: `pause()` did not hold a `delay()` step, and `stop()` did not cancel one.
- Security: `text` is now escaped instead of being inserted as HTML.
- Added TypeScript types, a minified build (`dist/text-typing-animation.min.js`) and tests.
- The published file is now a production build. The old one was a webpack development build that used `eval`.

## License

MIT
