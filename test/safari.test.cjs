const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const sandbox = {module:{}, URL, require: () => ({Plugin:class {}})};
vm.runInNewContext(fs.readFileSync('dist/main.js','utf8'),sandbox);
test('short links retain time and playlist in Safari', () => {
  const url = new URL(sandbox.toSafariUrl('https://youtu.be/dIUnD-beQK0?t=3899&list=test'));
  assert.equal(url.protocol, 'x-safari-https:');
  assert.equal(url.searchParams.get('v'), 'dIUnD-beQK0');
  assert.equal(url.searchParams.get('t'), '3899');
  assert.equal(url.searchParams.get('list'), 'test');
  assert.equal(sandbox.toSafariUrl('https://youtube.com.example.org/watch?v=abc'), null);
});
