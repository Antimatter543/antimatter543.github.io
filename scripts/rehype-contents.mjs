import { h } from 'hastscript';

// Reuse rendered labels (including KaTeX) without nesting links or repeating IDs.
function label(node) {
  if (node.type === 'text') return node;
  if (node.type !== 'element' || node.properties.dataFootnoteRef != null) return [];
  const children = node.children.flatMap(label);
  if (node.tagName === 'a') return children;
  if (node.tagName === 'img') return { type: 'text', value: node.properties.alt || '' };
  const { id, ...properties } = node.properties;
  return { ...node, properties, children };
}

export default function rehypeContents() {
  return (tree) => {
    const nodes = tree.children;
    const marker = nodes.findIndex(node => /^h[1-6]$/.test(node.tagName) &&
      ['contents', 'table-of-contents'].includes(node.properties.id));
    if (marker < 0) return;
    const sections = nodes.slice(marker + 1).filter(node => /^h[1-6]$/.test(node.tagName) && node.properties.id);
    if (!sections.length) return;

    const base = Math.min(...sections.map(node => Number(node.tagName[1])));
    const links = sections.map(node => h('a', {
      href: '#' + encodeURIComponent(node.properties.id),
      style: `--level: ${Number(node.tagName[1]) - base}`,
    }, node.children.flatMap(label)));
    nodes[marker] = h('nav.post-toc', { id: nodes[marker].properties.id, ariaLabel: 'Contents' },
      h('details', { open: true }, h('summary', 'Contents'), h('div.toc-links', links)));
  };
}
