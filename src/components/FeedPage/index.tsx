import React, { type ReactNode } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import type { FeedItem } from '@site/plugins/docs-feed';

type Props = { data: { items: FeedItem[] } };

const formatDate = (day: string): string =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/**
 * /feed: the readable list of what changed in these docs, newest first. /feed.xml carries the same items for feed
 * readers (`plugins/docs-feed.ts`).
 */
export default function FeedPage({ data }: Props): ReactNode {
  return (
    <Layout
      title="What changed in the docs"
      description="Every Growthify docs page, newest change first, with the day its words last changed. Follow the same list in any feed reader by subscribing to feed.xml."
    >
      <main className="container margin-vert--lg">
        <h1>What changed in the docs</h1>
        <p>
          Every page in the Growthify docs, ordered by the day its words last changed, newest first. The date comes
          from the page's own history, so a page only moves up when someone edits it. Follow the same list in a feed
          reader with <a href="/feed.xml">feed.xml</a>, or browse every page on the <Link to="/sitemap/">sitemap</Link>.
        </p>
        <ol>
          {data.items.map((item) => (
            <li key={item.permalink} className="margin-bottom--md">
              <Link to={item.permalink}>{item.title}</Link>
              {' · '}
              <time dateTime={item.date}>{formatDate(item.date)}</time>
              <br />
              {item.description}
            </li>
          ))}
        </ol>
      </main>
    </Layout>
  );
}
