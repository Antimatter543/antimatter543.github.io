# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

Anti's blog, titled "Antiraedus" (was "@antiraedus" until 2026-12-11, "Anti's Site" until 2026-12-01), at https://antimatter543.github.io. It is blog-only.
The professional portfolio (projects, apps, about-me, contact) lives at
**https://fowdar.dev**, built from a separate repo. Don't add portfolio content here.

Astro 5, static output, deployed to GitHub Pages by `.github/workflows/astro.yml`
on every push to `main`.

| Command | Purpose |
|---------|---------|
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Build to `./dist/` |
| `npm run preview` | Serve the build |

## Design: the old Jekyll minima look, on purpose

The site deliberately recreates Anti's old Jekyll site (minima theme, classic skin,
plus his custom Sass). Anti loved how simple it was. **Don't restyle it or invent a
new aesthetic.** The original is at `~/Projects/antimatter543.github.io-old`
(`_sass/minima/`, `_layouts/`, `_includes/`). `src/styles/minima.css` is a hand
port of that Sass, with the variables resolved. Its header comment lists the key values:

- System font stack, 18px/1.5 (restored at Anti's request, 2026-12-03). Content wrapper 760px.
- Dark header bar (`#212228`) with a green (`#8ed4a6`) "Antiraedus" title and page
  links. No avatar (Anti, 2026-12-11: just the name; `site-pic.PNG` is no longer shown), only
  the orange RSS icon beside the title. Under 600px it becomes a
  checkbox hamburger menu.
- Beige page body `rgb(247,242,236)`, blue links `#2a7ae2`, grey meta text `#828282`.
- A centered page heading with the circle divider (`PageHeading.astro`).
- Code blocks use shiki `monokai` on a dark slate. Blockquotes are brown italic.
  Post images are 80% wide with a grey border.
- The site is light-only, with no theme toggle.

## Layout of the code

- `src/layouts/Layout.astro`: head (SEO, OG/Twitter, canonical, `rel="me"`/author
  link to fowdar.dev, KaTeX CSS, RSS alternate, Cloudflare Web Analytics), header,
  `main.page-content > .wrapper`, footer.
- `src/layouts/Page.astro`: the old "page" layout for Markdown pages (`about.md`).
- `src/components/`: `Header`, `Footer` (author, social icons and RSS), `PageHeading`,
  `Comments` (giscus, mapped by pathname, light theme), `StructuredData` (JSON-LD),
  and `Redirect` (meta-refresh page).
- `src/lib/site.ts`: site constants (title, author "Yuvraj Fowdar (antiraedus)",
  `PORTFOLIO_URL`), `getPublishedPosts()`, `formatDate()` ("Aug 7, 2021"),
  `readTime()` (the old Jekyll rule: nothing under 250 words, else floor(words/250)
  minutes), `isGold()`.
- `src/lib/feed.ts`: the RSS feed, served at both `/rss.xml` and `/feed.xml`, with
  `public/rss.xsl` as its stylesheet: opened in a browser, the feed renders as a minima-styled
  "Subscribe via RSS" page (what RSS is, the feed URL with a Copy button, the post list).
- RSS links (2026-12-11, Anti asked): the orange RSS icon sits right next to the "Antiraedus"
  title in the header (`.site-rss` in `minima.css`), and `src/components/RssSubscribe.astro` adds
  a "Want the next one? Subscribe via RSS" line at the end of every post, before the comments.
  Anti rejected a "New posts in your feed reader" line on the home page: don't put one back.
- `src/lib/legacy.ts`: old-URL redirects (see below).

### Pages
- `/` (`index.astro`): "Home" heading, the centred line "Existence is absurdly
  interesting and we should try to make the most of it." (replaced the "Hey! 👋"
  intro, 2026-12-03), the xkcd 137
  strip, then the post list (the fowdar.dev pointer moved to /about/, 2026-12-04)
  (date and read time, title, excerpt = `description`). Posts dated before
  `OLDER_POSTS_BEFORE` (2023-03-01, in `site.ts`: Feb 2023 and older) are listed under an "Older posts (years)"
  divider (Anti, 2026-12-04: new posts are the full-send, opinionated ones).
- `/archive/`: all posts grouped by month, as the old archive.html did.
- `/about/` (`about.md`): short About, from the old about.md.
- `/blog/<slug>/`: posts. Title, date (• Modified date), read time, content, comments.
- `/404`: the old 404 text.
- Redirect-only pages (meta refresh, `noindex`, left out of the sitemap):
  - `/:year/:month/:day/:title/` and `/blog/:year/:month/:day/:title/`: old Jekyll
    permalinks, mapped to `/blog/<slug>/`. They are derived from each post's filename
    date and its `pubDate`. Odd dates from the old Jekyll front matter go in
    `EXTRA_LEGACY_PATHS`.
  - `/projects/` and `/projects/<slug>/`: go to `https://fowdar.dev/projects[/<slug>]`
    (`MOVED_PROJECT_SLUGS`).
  - `/blog/`: goes to `/`.

## Posts

Posts are Markdown files in `src/content/blog/`. The schema is in
`src/content/config.ts`. Filenames are `YYYY-MM-DD-title.md`, and the filename is the
URL slug. **Never rename a published post's file**: that changes its URL, its giscus
thread and its RSS guid.

Frontmatter: `title`, `description` (shown as the home-page excerpt and may contain
inline HTML), `pubDate`, optional `updatedDate`, `heroImage` (only used as the
OG/Twitter image, not rendered), `tags`, `draft`, `hideFromLatest`.

- `draft: true` removes the post entirely: no page, no listing, no feed entry.
  Exception: `BLOG_PREVIEW_DRAFTS=1 npm run dev` includes drafts locally; production builds still exclude them. Vault import: `~/Documents/The-Vault-Obsidian/scripts/README-blog-export.md`.
- `hideFromLatest: true` keeps the page, the archive entry and the feed entry, but
  leaves the post off the home list.
- `wip: true` (Anti, 2026-12-09) is a teaser for an unwritten post: it is listed on the home page with
  "WIP" in the meta line and an unlinked title, and gets no page, feed, archive or sitemap entry.
  The body can be empty. Remove the flag (or overwrite with the vault export) when the post is written.
  First use: `2026-12-09-incomprehensive-consciousness-guide.md` (vault `post-name`, so a later export keeps the slug).
- A `gold` tag gives the title the purple-gold gradient in the home list.
- Math: `remark-math` with `rehype-katex`. Multi-line display math needs `$$` alone on
  its own line, both opening and closing. If you write `$$\begin{aligned}` ...
  `\end{aligned}$$`, the block never closes and swallows the rest of the post.
- A heading named "Contents" gets an auto-generated TOC (`scripts/remark-toc-insert.mjs`, built on
  `mdast-util-toc`), styled as the old boxed TOC. It is *inserted* under the heading, so text after "Contents"
  (e.g. an intro) is kept; plain `remark-toc` deleted it. After changing a remark plugin, clear `.astro/`
  before a local build: the content cache keeps the old render.
- `previewImage` (frontmatter, opt-in) shows a picture under the post's excerpt on the home page and is the
  OG/Twitter card image when there is no `heroImage`. `heroImage` alone is card-only (old posts use it). The vault
  export script passes both through.
- The post header (title, date) sits close to the first content (header margin 0.5 unit, first child margin-top 0).
- Post images open in a lightbox on click (`<dialog id="lightbox">` + inline script in `blog/[slug].astro`); images inside links are skipped.
- Post headings sit close to the text below them (heading margin-bottom 0.4 unit, next element margin-top 0).
- Images go in `public/blog/...` and are referenced as `/blog/...`.

## Feeds and SEO

- `/rss.xml` and `/feed.xml` (the old jekyll-feed URL) are the same feed. Item
  links/guids are `/blog/<slug>/`. Keep them stable, or readers will see duplicates.
- Each page has a canonical URL, OG/Twitter tags, `meta author` "Yuvraj Fowdar
  (antiraedus)" and `rel="me"`/`rel="author"` links to https://fowdar.dev. Posts also
  have BlogPosting JSON-LD with the author `Person` (url fowdar.dev, sameAs
  GitHub/YouTube).
- The sitemap comes from `@astrojs/sitemap`. Redirect pages are filtered out in
  `astro.config.mjs`.
