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

test('leaves code examples untouched', () => {
  const tree = { type: 'root', children: [
    { type: 'code', value: '![[sample.png]] [[Some note]]' },
    { type: 'inlineCode', value: '![[sample.png]] [[Some note]]' },
  ] };
  const original = structuredClone(tree);
  remarkObsidianImages()(tree, { path: '/site/post.md' });
  assert.deepEqual(tree, original);
});

test('shows regular note links as plain text, next to images too', () => {
  const paragraph = { type: 'paragraph', children: [
    { type: 'text', value: 'See ([[Endgames of Humanity]]), [[Note#Part|this bit]] and ![[a.png]] [[Other]]' },
  ] };
  remarkObsidianImages()({ type: 'root', children: [paragraph] }, { path: '/site/p.md' });
  assert.deepEqual(paragraph.children, [
    { type: 'text', value: 'See (Endgames of Humanity), this bit and ' },
    { type: 'image', url: '/blog/obsidian/p/a.png', alt: '' },
    { type: 'text', value: ' Other' },
  ]);
});

test('respects Obsidian pixel widths within the text column and keeps captions as alt text', () => {
  const tree = { type: 'root', children: [
    { type: 'text', value: '![[snow.png|350]]![[party.png|Party on a ship]]' },
  ] };
  remarkObsidianImages()(tree, { path: '/site/post.md' });
  const [photo, captioned] = tree.children;
  assert.equal(photo.data.hProperties.style, 'width: min(100%, 350px)');
  assert.equal(photo.alt, '');
  assert.equal(captioned.alt, 'Party on a ship');
  assert.equal(captioned.data, undefined);
});
