import { z, defineCollection } from 'astro:content';

// Blog posts. `draft: true` posts get no page, no feed entry and no listing.
// `hideFromLatest: true` posts get a page (and stay in the archive and feed)
// but are left off the home page list.
const blogCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    // Shown as the excerpt under the title on the home page (minima
    // `show_excerpts`). May contain inline HTML, as the old Jekyll excerpts did.
    description: z.string(),
    pubDate: z.string().transform((str) => new Date(str)),
    updatedDate: z.string().transform((str) => new Date(str)).optional(),
    // Only used for the OG/Twitter card image; not rendered on the page.
    heroImage: z.string().optional(),
    // Opt-in picture shown under the excerpt on the home page; also the OG/Twitter card image when
    // there is no heroImage. Site path, e.g. /blog/obsidian/<post-file-name>/figure.png.
    previewImage: z.string().optional(),
    // A 'gold' tag gives the title the old purple-gold gradient in lists.
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    hideFromLatest: z.boolean().default(false),
    // A teaser for a post that isn't written yet: listed on the home page (unlinked, meta says WIP),
    // but no page, no feed entry, no archive entry. Drop the flag once the post is written.
    wip: z.boolean().default(false),
  }),
});

export const collections = {
  blog: blogCollection,
};
