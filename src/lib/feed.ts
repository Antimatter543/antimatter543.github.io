import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts, SITE_TITLE } from './site';

/**
 * The one RSS feed, served at /rss.xml and at /feed.xml (the old jekyll-feed
 * URL). Item links (and so guids) stay `/blog/<slug>/` exactly as before, so
 * existing subscribers see no duplicates. Change them and every reader
 * re-shows every post.
 */
export async function buildFeed(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: SITE_TITLE,
    description: "Anti's blog: projects I've done, thoughts I've had and data I've collected.",
    site: context.site!,
    // Browsers render the feed through this as a readable page with subscribe help.
    stylesheet: '/rss.xsl',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: `/blog/${post.slug}/`,
    })),
  });
}
