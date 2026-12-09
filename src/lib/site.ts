import { getCollection, type CollectionEntry } from 'astro:content';

export const SITE_TITLE = '@antiraedus';
export const SITE_SUBTITLE = "Anti's Site of Wonderousness";
export const SITE_DESCRIPTION =
  "Anti's blog: projects I've done, thoughts I've had and data I've collected.";

// The professional portfolio lives on its own domain now.
export const PORTFOLIO_URL = 'https://fowdar.dev';

export const AUTHOR = {
  name: 'Yuvraj Fowdar',
  handle: 'antiraedus',
  display: 'Yuvraj Fowdar (antiraedus)',
  url: PORTFOLIO_URL,
  sameAs: [
    PORTFOLIO_URL,
    'https://github.com/Antimatter543',
    'https://www.youtube.com/@antiraedus',
  ],
};

export const SOCIAL_LINKS = [
  { platform: 'github', url: 'https://github.com/Antimatter543' },
  { platform: 'youtube', url: 'https://www.youtube.com/@antiraedus' },
] as const;

export type Post = CollectionEntry<'blog'>;

const byNewest = (a: Post, b: Post) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

/** Published posts, or drafts during an explicitly enabled local dev preview. WIP teasers are excluded. */
export async function getPublishedPosts(): Promise<Post[]> {
  const previewDrafts = import.meta.env.DEV && process.env.BLOG_PREVIEW_DRAFTS === '1';
  const posts = await getCollection('blog', ({ data }) => !data.wip && (!data.draft || previewDrafts));
  return posts.sort(byNewest);
}

/** WIP teasers (`wip: true`, not drafts): listed on the home page only, with no link. */
export async function getWipPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => data.wip && !data.draft);
  return posts.sort(byNewest);
}

/** Home page list: published posts plus WIP teasers, newest first. */
export async function getHomePosts(): Promise<Post[]> {
  return [...(await getPublishedPosts()), ...(await getWipPosts())].sort(byNewest);
}

export const postUrl = (post: Post) => `/blog/${post.slug}`;

/** A frontmatter image path as a URL: absolute URLs and /paths unchanged, bare paths rooted at the site. */
export const imageUrl = (path: string) => (/^https?:\/\//.test(path) || path.startsWith('/') ? path : `/${path}`);

/** minima's date_format "%b %-d, %Y", e.g. "Aug 7, 2021". Dates are UTC midnights. */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * The old Jekyll read_times.html: words counted on the post with markup
 * stripped, nothing shown under 250 words, otherwise floor(words / 250).
 */
export function readTime(body: string | undefined): string | null {
  const text = (body ?? '')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/[#>*_`|~\-=]+/g, ' ');
  const words = text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
  if (words < 250) return null;
  return `${Math.floor(words / 250)} minute read`;
}

export const isGold = (post: Post) => post.data.tags.includes('gold');

/** Posts published before this date are listed under "Older posts" on the home page. */
export const OLDER_POSTS_BEFORE = new Date('2023-03-01');
export const isOlderPost = (post: Post) => post.data.pubDate < OLDER_POSTS_BEFORE;
