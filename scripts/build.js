// Builds a UMD bundle (works with <script>, CommonJS/Node, and AMD).
var esbuild = require('esbuild');

var banner =
  '/*! text-typing-animation v' + require('../package.json').version + ' | MIT */\n' +
  "(function (root, factory) {\n" +
  "  if (typeof module === 'object' && module.exports) module.exports = factory();\n" +
  "  else if (typeof define === 'function' && define.amd) define([], factory);\n" +
  "  else root.TextTypingAnimation = factory();\n" +
  "})(typeof self !== 'undefined' ? self : this, function () {";
var footer = 'return TextTypingAnimation;\n});';

function build(minify, outfile) {
  return esbuild.build({
    entryPoints: ['src/index.js'],
    bundle: true,
    format: 'iife',
    globalName: 'TextTypingAnimation',
    target: 'es5',
    minify: minify,
    banner: { js: banner },
    footer: { js: footer },
    outfile: outfile,
    logLevel: 'info',
  });
}

Promise.all([
  build(false, 'dist/text-typing-animation.js'),
  build(true, 'dist/text-typing-animation.min.js'),
]).catch(function () {
  process.exit(1);
});
