import assert from 'node:assert/strict';
import test from 'node:test';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import config from '../astro.config.mjs';

const processor = await createMarkdownProcessor(config.markdown);
const render = async source => (await processor.render(source, { fileURL: new URL('file:///post.md') })).code;

test('leaves ordinary posts and empty Contents sections alone', async () => {
  assert.doesNotMatch(await render('## Intro\n\n## End'), /post-toc/);
  assert.match(await render('## Contents\n\nIntro'), /<h2 id="contents">Contents<\/h2>/);
});

test('keeps intro text and links only to headings after the marker using actual IDs', async () => {
  const html = await render(String.raw`# Before

## Contents

Keep this paragraph.

### Preface

## NeurIPS

## NeurIPS!!

#### A [link](https://example.com/) 🌲

## Find $\theta$
`);
  const toc = html.match(/<nav[^>]*>(.*?)<\/nav>/s)[1];
  assert.match(html, /<p>Keep this paragraph\.<\/p>/);
  assert.doesNotMatch(toc, /example\.com|Before/);
  assert.match(toc, /class="katex"/);
  const links = [...toc.matchAll(/href="#([^"]+)"/g)].map(m => decodeURIComponent(m[1]));
  const ids = [...html.matchAll(/<h[1-6] id="([^"]+)"/g)].slice(1).map(m => m[1]);
  assert.deepEqual(links, ids);
  assert.equal(new Set(links).size, 5);
});

test('also accepts Table of Contents', async () => {
  assert.match(await render('## Table of Contents\n\n## One'), /href="#one"/);
});
