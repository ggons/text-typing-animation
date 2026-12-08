const { test, mock, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');

// Run every test against the built UMD bundle, the file users actually get.
const TextTypingAnimation = require(path.join(__dirname, '..', 'dist', 'text-typing-animation.js'));

function el() {
  return { innerHTML: '' };
}

beforeEach(() => mock.timers.enable({ apis: ['setInterval', 'setTimeout'] }));
afterEach(() => mock.timers.reset());

function tick(ms, times = 1) {
  for (let i = 0; i < times; i++) mock.timers.tick(ms);
}

test('loads in Node without a window object', () => {
  assert.equal(typeof TextTypingAnimation, 'function');
  assert.equal(typeof globalThis.window, 'undefined');
});

test('types Hangul jamo by jamo', () => {
  const e = el();
  const frames = [];
  new TextTypingAnimation(e).go({ text: '한글', delay: 10 });
  for (let i = 0; i < 6; i++) {
    tick(10);
    frames.push(e.innerHTML);
  }
  assert.deepEqual(frames, ['ㅎ', '하', '한', '한ㄱ', '한그', '한글']);
});

test('escapes HTML instead of injecting it', () => {
  const e = el();
  const tta = new TextTypingAnimation(e).go({ text: '<img src=x onerror=alert(1)>', duration: 10 });
  tick(10, 40);
  assert.equal(tta.text, '<img src=x onerror=alert(1)>');
  assert.equal(e.innerHTML, '&lt;img src=x onerror=alert(1)&gt;');
});

test('renders line breaks as <br>', () => {
  const e = el();
  new TextTypingAnimation(e).go({ text: 'a\nb', delay: 1 });
  tick(1, 5);
  assert.equal(e.innerHTML, 'a<br>b');
});

test('append, back(string) and back() all work', () => {
  const e = el();
  const tta = new TextTypingAnimation(e)
    .go({ text: 'Hello', delay: 1 })
    .go({ text: ' World', delay: 1, append: true });
  tick(1, 20);
  assert.equal(tta.text, 'Hello World');

  tta.back(' World'); // string form, default 100ms per frame
  tick(100, 20);
  assert.equal(tta.text, 'Hello');

  tta.back();
  tick(100, 20);
  assert.equal(tta.text, '');
});

test('delay() and clear() do not leak globals', () => {
  const e = el();
  new TextTypingAnimation(e).go({ text: 'a', delay: 1 }).delay(5).clear();
  tick(1, 10);
  assert.equal(e.innerHTML, '');
  assert.equal('obj' in globalThis, false);
});

test('pause() also holds a delay step until restart()', () => {
  const e = el();
  const tta = new TextTypingAnimation(e)
    .go({ text: 'a', delay: 1 })
    .delay(10)
    .go({ text: 'b', delay: 1 });
  tick(1); // 'a' typed, delay starts
  tta.pause();
  tick(10, 5);
  assert.equal(e.innerHTML, 'a');
  tta.restart();
  tick(1, 2);
  assert.equal(e.innerHTML, 'b');
});

test('stop() cancels a pending delay', () => {
  const e = el();
  const tta = new TextTypingAnimation(e)
    .go({ text: 'a', delay: 1 })
    .delay(10)
    .go({ text: 'b', delay: 1 });
  tick(1);
  tta.stop();
  tick(10, 5);
  assert.equal(e.innerHTML, 'a');
});

test('steps added after the queue finished still run', () => {
  const e = el();
  const tta = new TextTypingAnimation(e).go({ text: 'a', delay: 1 });
  tick(1, 3);
  tta.go({ text: 'b', delay: 1, append: true });
  tick(1, 3);
  assert.equal(tta.text, 'ab');
});

test('an empty step does not freeze the queue', () => {
  const e = el();
  new TextTypingAnimation(e).go('').go({ text: 'ok', delay: 1 });
  tick(1, 5);
  assert.equal(e.innerHTML, 'ok');
});

test('repeat: number runs that many times', () => {
  const e = el();
  const seen = [];
  const tta = new TextTypingAnimation(e, { repeat: 2 }).go({ text: 'x', delay: 1 }).delay(3).clear();
  for (let i = 0; i < 20; i++) {
    tick(1);
    seen.push(e.innerHTML);
  }
  const runs = seen.filter((v, i) => v === 'x' && seen[i - 1] !== 'x').length;
  assert.equal(runs, 2);
  assert.equal(tta.text, '');
});
