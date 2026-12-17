import { basename, extname } from 'node:path';

/** Note links like [[Note]] or [[Note#Part|shown text]] have no page on the site: show their text only. */
const noteLink = /(?<!!)\[\[([^\]|\r\n]+?)(?:\|([^\]\r\n]*))?\]\]/g;
const unlink = (node) =>
  node.type === 'text'
    ? { ...node, value: node.value.replace(noteLink, (_, name, alias) => alias || name.split('#')[0].trim()) }
    : node;

/** Render Obsidian image embeds without rewriting the source Markdown. */
export default function remarkObsidianImages() {
  return (tree, file) => {
    const slug = basename(file.path, extname(file.path));
    function walk(node) {
      if (!Array.isArray(node.children)) return;
      node.children = node.children.flatMap((child) => {
        if (child.type !== 'text') {
          walk(child);
          return [child];
        }
        const pattern = /!\[\[([^\]\r\n]+\.(?:png|jpe?g|gif|webp|svg|avif))(?:\|([^\]\r\n]*))?\]\]/gi;
        const nodes = [];
        let end = 0;
        for (const match of child.value.matchAll(pattern)) {
          if (match.index > end) nodes.push({ type: 'text', value: child.value.slice(end, match.index) });
          const name = basename(match[1].replaceAll('\\', '/'));
          const alias = match[2] || '';
          const width = /^[1-9]\d*$/.test(alias) ? alias : null;
          nodes.push({
            type: 'image',
            ...(width && { data: { hProperties: { style: `width: min(100%, ${width}px)` } } }),
            url: `/blog/obsidian/${encodeURIComponent(slug)}/${encodeURIComponent(name)}`,
            alt: /^\d+(x\d+)?$/.test(alias) ? '' : alias,
          });
          end = match.index + match[0].length;
        }
        if (end === 0) return [unlink(child)];
        if (end < child.value.length) nodes.push({ type: 'text', value: child.value.slice(end) });
        return nodes.map(unlink);
      });
    }
    walk(tree);
  };
}
