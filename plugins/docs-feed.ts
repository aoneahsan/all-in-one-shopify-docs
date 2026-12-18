/**
 * docs-feed: `/feed/` for people and `/feed.xml` (RSS 2.0) for machines, from the docs this site publishes
 * (all-in-one-shopify-docs#1, FEED-1..3), plus the `/sitemap/` page listing every docs page by section.
 *
 * This site has no blog, so each item is a docs page and its `<pubDate>` is the day the page's words last changed
 * in git (`lastUpdatedAt`, the same date the page shows), never the build day: two builds of the same commit write
 * the same feed. Newest first, at most 50 items. Every `<link>` is the page's canonical, slashed URL.
 */
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import type { LoadContext, Plugin } from '@docusaurus/types';

/** One page in the feed. */
export interface FeedItem {
  title: string;
  description: string;
  permalink: string;
  /** `YYYY-MM-DD`, the day the page's words last changed. */
  date: string;
}

interface DocLike {
  title: string;
  description: string;
  permalink: string;
  lastUpdatedAt?: number | null;
  unlisted?: boolean;
}

interface DocsContent {
  loadedVersions?: { docs: DocLike[] }[];
}

const MAX_ITEMS = 50;
const FEED_TITLE = 'Growthify documentation updates';
const FEED_DESCRIPTION =
  'The Growthify documentation pages, newest change first: installation, every module, the storefront blocks, the APIs and the comparisons.';

const xmlEscape = (text: string): string =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Docs permalinks come without the trailing slash `trailingSlash: true` adds at link time; this site serves `/x/`. */
const slashed = (permalink: string): string => (permalink.endsWith('/') ? permalink : `${permalink}/`);

const rfc822 = (day: string): string => new Date(`${day}T00:00:00Z`).toUTCString();

/**
 * The dated docs pages, newest first.
 *
 * @param docs - the docs plugin's loaded content
 * @returns up to 50 items; a page git cannot date is left out rather than given the build day
 */
export function feedItems(docs: DocsContent | undefined): FeedItem[] {
  return (docs?.loadedVersions?.[0]?.docs ?? [])
    .filter((doc) => !doc.unlisted && typeof doc.lastUpdatedAt === 'number')
    .map((doc) => ({
      title: doc.title,
      description: doc.description,
      permalink: slashed(doc.permalink),
      date: new Date(doc.lastUpdatedAt as number).toISOString().slice(0, 10),
    }))
    .sort((a, b) => b.date.localeCompare(a.date) || a.permalink.localeCompare(b.permalink))
    .slice(0, MAX_ITEMS);
}

/** One page on /sitemap/. */
export interface SitemapEntry {
  title: string;
  description: string;
  permalink: string;
}

/**
 * Every listed docs page, grouped by its first path segment, sections and pages in path order.
 *
 * @param docs - the docs plugin's loaded content
 * @returns `[section, pages]` pairs; top-level pages fall under `''`
 */
export function sitemapSections(docs: DocsContent | undefined): [string, SitemapEntry[]][] {
  const groups = new Map<string, SitemapEntry[]>();
  const listed = (docs?.loadedVersions?.[0]?.docs ?? []).filter((doc) => !doc.unlisted);
  for (const doc of [...listed].sort((a, b) => a.permalink.localeCompare(b.permalink))) {
    const segments = doc.permalink.split('/').filter(Boolean);
    const section = segments.length > 1 ? (segments[0] ?? '') : '';
    groups.set(section, [
      ...(groups.get(section) ?? []),
      { title: doc.title, description: doc.description, permalink: slashed(doc.permalink) },
    ]);
  }
  return [...groups.entries()];
}

/**
 * RSS 2.0 for the given items.
 *
 * @param siteUrl - the site origin, no trailing slash
 * @param items - newest first
 * @returns the feed document
 */
export function renderFeedXml(siteUrl: string, items: FeedItem[]): string {
  const newest = items[0]?.date;
  const entries = items
    .map(
      (item) => `    <item>
      <title>${xmlEscape(item.title)}</title>
      <link>${siteUrl}${item.permalink}</link>
      <guid isPermaLink="true">${siteUrl}${item.permalink}</guid>
      <pubDate>${rfc822(item.date)}</pubDate>
      <description>${xmlEscape(item.description)}</description>
    </item>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${FEED_TITLE}</title>
    <link>${siteUrl}/</link>
    <description>${xmlEscape(FEED_DESCRIPTION)}</description>
    <language>en</language>
${newest ? `    <lastBuildDate>${rfc822(newest)}</lastBuildDate>\n` : ''}    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml"/>
${entries}
  </channel>
</rss>
`;
}

/** The plugin: the /feed route, the feed.xml file, and the discovery link in every page head. */
export default function docsFeed(context: LoadContext): Plugin {
  const siteUrl = context.siteConfig.url.replace(/\/+$/, '');
  let items: FeedItem[] = [];
  return {
    name: 'docs-feed',
    async allContentLoaded({ allContent, actions }) {
      const docs = allContent['docusaurus-plugin-content-docs']?.default as DocsContent | undefined;
      items = feedItems(docs);
      // createData returns an absolute path, which Docusaurus would write into the client bundle; the alias keeps
      // this machine's folders out of the published JavaScript.
      const alias = (file: string) => `@generated/${path.relative(context.generatedFilesDir, file).split(path.sep).join('/')}`;
      const feed = await actions.createData('docs-feed.json', JSON.stringify({ items }));
      actions.addRoute({ path: '/feed/', component: '@site/src/components/FeedPage', exact: true, modules: { data: alias(feed) } });
      const sitemap = await actions.createData('docs-sitemap.json', JSON.stringify({ sections: sitemapSections(docs) }));
      actions.addRoute({
        path: '/sitemap/',
        component: '@site/src/components/SitemapPage',
        exact: true,
        modules: { data: alias(sitemap) },
      });
    },
    injectHtmlTags() {
      return {
        headTags: [
          {
            tagName: 'link',
            attributes: { rel: 'alternate', type: 'application/rss+xml', title: FEED_TITLE, href: `${siteUrl}/feed.xml` },
          },
        ],
      };
    },
    async postBuild({ outDir }) {
      writeFileSync(path.join(outDir, 'feed.xml'), renderFeedXml(siteUrl, items));
    },
  };
}
