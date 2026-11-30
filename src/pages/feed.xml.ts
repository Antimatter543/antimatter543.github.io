// The old Jekyll site's feed URL (jekyll-feed), kept so old subscribers still
// get posts. Same items and guids as /rss.xml.
import type { APIContext } from 'astro';
import { buildFeed } from '../lib/feed';

export const GET = (context: APIContext) => buildFeed(context);
