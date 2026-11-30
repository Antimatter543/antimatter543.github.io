import { getPublishedPosts, PORTFOLIO_URL, type Post } from './site';

/**
 * Old URLs that must keep resolving.
 *
 * The Jekyll blog used `permalink: :year/:month/:day/:title`, where :title
 * came from the filename and the date from front matter `date:` if set (else
 * the filename). An even older version served the same under /blog/. Each
 * post's legacy paths are derived from both its filename date and its
 * pubDate, plus any odd dates listed in EXTRA_LEGACY_PATHS.
 */
const EXTRA_LEGACY_PATHS: Record<string, string[]> = {
  // Jekyll front matter had `date: 12-08-2021` (dd-mm-yyyy) for this post.
  '2021-08-18-reflecting-rays': ['2021/08/12/reflecting-rays'],
};

const pad = (n: number) => String(n).padStart(2, '0');

export function legacyPaths(post: Post): string[] {
  const m = post.slug.match(/^(\d{4})-(\d{2})-(\d{2})-(.+)$/);
  if (!m) return EXTRA_LEGACY_PATHS[post.slug] ?? [];
  const [, y, mo, d, title] = m;
  const pub = post.data.pubDate;
  const paths = new Set([
    `${y}/${mo}/${d}/${title}`,
    `${pub.getUTCFullYear()}/${pad(pub.getUTCMonth() + 1)}/${pad(pub.getUTCDate())}/${title}`,
    ...(EXTRA_LEGACY_PATHS[post.slug] ?? []),
  ]);
  return [...paths];
}

/** getStaticPaths payload for the /:year/:month/:day/:title redirect routes. */
export async function legacyPostRedirects() {
  const posts = await getPublishedPosts();
  return posts.flatMap((post) =>
    legacyPaths(post).map((p) => {
      const [year, month, day, title] = p.split('/');
      return { params: { year, month, day, title }, props: { to: `/blog/${post.slug}/` } };
    }),
  );
}

/**
 * The portfolio (projects) moved to fowdar.dev. These were the project pages
 * this site used to serve at /projects/<slug>.
 */
export const MOVED_PROJECT_SLUGS = [
  'ai-sports-2021',
  'alzheimer-transformer',
  'bilateral',
  'codeduel',
  'dataplanet',
  'financial-extractor',
  'flask-weather-viz',
  'karpathy-nn-lectures',
  'multi-thread-pass-cracker',
  'nudge',
  'piano',
  'questr',
  'soulsync',
];

export const projectUrl = (slug: string) => `${PORTFOLIO_URL}/projects/${slug}`;
