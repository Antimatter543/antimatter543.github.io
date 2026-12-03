# Anti's Site

Anti's blog at https://antimatter543.github.io. It is built with Astro in the style of
the old Jekyll minima site. The professional portfolio lives at
[fowdar.dev](https://fowdar.dev).

```sh
npm install
npm run dev     # localhost:4321
npm run build   # ./dist
```

Posts live in `src/content/blog/`. See `CLAUDE.md` for the structure, the post
frontmatter and the old-URL redirects. Pushing to `main` deploys to GitHub Pages.

## Preview drafts locally

Run `BLOG_PREVIEW_DRAFTS=1 npm run dev` to include drafts in the local development
server. Production builds always exclude drafts, even with that variable set.

Import a vault post with `python3 scripts/export_blog.py "Media/Writing/blogposts/POST.md" --preview --copy-images`
from `~/Documents/The-Vault-Obsidian`. Only YAML changes; body bytes are preserved.
Use `--overwrite --output-name EXISTING-FILENAME.md` for repeat exports to a stable URL.
See the vault's `scripts/README-blog-export.md` for publication dates and options.

Obsidian image embeds (`![[image.png]]`) are rendered by the local remark plugin, including inside footnotes. The exporter copies images to `public/blog/obsidian/<post-filename>/` without changing the Markdown body.
