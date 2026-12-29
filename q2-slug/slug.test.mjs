import test from 'node:test';
import assert from 'node:assert/strict';
import { slugify } from './slug.mjs';

test('trim、转小写并用连字符连接', () => {
  assert.equal(slugify('  Hello World  '), 'hello-world');
});

test('非字母数字字符折叠为单个连字符', () => {
  assert.equal(slugify('Node.js & Express!!'), 'node-js-express');
});

test('多余空白与连续符号折叠', () => {
  assert.equal(slugify('  Multiple   spaces -- ok '), 'multiple-spaces-ok');
});
