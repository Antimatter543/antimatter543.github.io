import { toc } from 'mdast-util-toc';

/**
 * Like remark-toc, but inserts the contents list right after the "Contents" heading and keeps whatever follows it
 * (remark-toc replaces everything up to the next heading, which deleted intro text placed under "Contents").
 */
export default function remarkTocInsert(options = {}) {
  const settings = { tight: true, ...options };
  return (tree) => {
    const result = toc(tree, settings);
    if (result.index === undefined || result.index === -1 || !result.map) return;
    tree.children.splice(result.index, 0, result.map);
  };
}
