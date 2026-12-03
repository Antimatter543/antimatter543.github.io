import assert from 'node:assert/strict';
import test from 'node:test';
import remarkObsidianImages from './remark-obsidian-images.mjs';

test('renders an image after footnote credit while retaining adjacent text', () => {
  const paragraph = { type: 'paragraph', children: [{ type: 'text', value: 'Credit![[Graph image.png]] after' }] };
  const tree = { type: 'root', children: [{ type: 'footnoteDefinition', children: [paragraph] }] };
  remarkObsidianImages()(tree, { path: '/site/src/content/blog/stable-post.md' });
  assert.deepEqual(paragraph.children, [
    { type: 'text', value: 'Credit' },
    { type: 'image', url: '/blog/obsidian/stable-post/Graph%20image.png', alt: '' },
    { type: 'text', value: ' after' },
  ]);
});

test('leaves code examples and regular note links untouched', () => {
  const tree = { type: 'root', children: [
    { type: 'code', value: '![[sample.png]]' },
    { type: 'inlineCode', value: '![[sample.png]]' },
    { type: 'text', value: '[[Some note]]' },
  ] };
  const original = structuredClone(tree);
  remarkObsidianImages()(tree, { path: '/site/post.md' });
  assert.deepEqual(tree, original);
});
