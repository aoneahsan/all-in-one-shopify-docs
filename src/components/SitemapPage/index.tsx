import React, { type ReactNode } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import type { SitemapEntry } from '@site/plugins/docs-feed';

type Props = { data: { sections: [string, SitemapEntry[]][] } };

const SECTION_NAMES: Record<string, string> = {
  '': 'Overview',
  admin: 'Plans and admin',
  api: 'APIs and Shopify webhooks',
  compare: 'Moving from another app',
  developers: 'Developers',
  'getting-started': 'Getting started',
  legal: 'Legal',
  modules: 'Modules',
  storefront: 'Storefront',
  'white-label': 'White-label licence',
};

/** /sitemap/: every docs page by section, for people. Machines read /sitemap.xml. */
export default function SitemapPage({ data }: Props): ReactNode {
  return (
    <Layout
      title="Every page in the Growthify docs"
      description="Every page in the Growthify documentation, grouped by section: getting started, modules, storefront, APIs, developers, plans and comparisons."
    >
      <main className="container margin-vert--lg">
        <h1>Every page in the Growthify docs</h1>
        <p>
          The whole documentation on one page, grouped by section. Search engines read the same list from{' '}
          <a href="/sitemap.xml">sitemap.xml</a>; the newest changes are on the <Link to="/feed/">feed page</Link>.
        </p>
        {data.sections.map(([section, pages]) => (
          <section key={section || 'overview'} className="margin-bottom--lg">
            <h2>{SECTION_NAMES[section] ?? section}</h2>
            <ul>
              {pages.map((page) => (
                <li key={page.permalink}>
                  <Link to={page.permalink}>{page.title}</Link>: {page.description}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </main>
    </Layout>
  );
}
