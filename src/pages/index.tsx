import type { ReactNode } from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import { OTHER_PLATFORMS } from '@site/src/data/platforms';
import {
  HOME_DESCRIPTION,
  HOME_FAQ,
  HOME_TITLE,
  HOME_UPDATED,
  POPULAR_GUIDES,
  PRODUCT_LINKS,
  START_HERE,
  type GuideLink,
} from '@site/src/data/homeContent';
import HomeGuide from '@site/src/components/HomeGuide';
import styles from './index.module.css';

const longDate = (day: string): string =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });

/** The FAQ below, as FAQPage structured data: the same questions and answers, never a different set. */
const faqJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME_FAQ.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
});

function Hero(): ReactNode {
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <img src="/img/logo.svg" alt="Growthify logo" width={88} height={88} />
        <Heading as="h1" className="hero__title">
          Growthify documentation
        </Heading>
        <p className="hero__subtitle">
          Popups, reviews, wishlists, bundles, a cart drawer, and cookie consent, as modules in one app for Shopify store
          owners. Here you install it, place its theme blocks, and look up what each of the 16 modules does.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/getting-started/installation/">
            Install Growthify
          </Link>
          <Link className="button button--outline button--secondary button--lg" to="/intro/">
            What Growthify is
          </Link>
        </div>
        <p className={styles.also}>
          <span>Get Growthify</span>
          {OTHER_PLATFORMS.map((platform) => (
            <Link key={platform.id} href={platform.href}>
              {platform.name}
            </Link>
          ))}
          <Link to="/apps/">All apps</Link>
        </p>
      </div>
    </header>
  );
}

function GuideList({ guides }: { guides: readonly GuideLink[] }): ReactNode {
  return (
    <ul className={styles.guides}>
      {guides.map((guide) => (
        <li key={guide.to}>
          <Link to={guide.to}>{guide.title}</Link>
          <span>{guide.text}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout title={HOME_TITLE} description={HOME_DESCRIPTION}>
      <Head>
        <script type="application/ld+json">{faqJsonLd}</script>
      </Head>
      <Hero />
      <main className={clsx('container margin-vert--xl', styles.body)}>
        <section aria-labelledby="about">
          <Heading as="h2" id="about">
            What these docs cover
          </Heading>
          <p>
            Growthify is one Shopify app that does the jobs most stores hand to five separate apps: popups, product reviews,
            a wishlist, bundles and quantity breaks, a cart drawer with upsells, and cookie consent, plus reports on
            what each of them did. Each of the 16 modules is switched on or off on its own, and a module that is off
            sends no code to your storefront.
          </p>
          <p>
            These pages are written for the person setting it up: the store owner, or the developer they hired. They
            start with the install and the one step that is never optional, turning on the Growthify Embed in the
            theme editor. Then they walk through every module, the 72 theme blocks and where each renders, the 55
            storefront endpoints behind the app proxy, and the keys, webhooks and assistant connections a developer
            can use to reach one store's data.
          </p>
          <p>
            The Shopify App Store listing isn't published yet, and the pages say so wherever it matters. For what the
            app costs, the{' '}
            <a href={PRODUCT_LINKS.pricing}>Growthify plans and limits on the pricing page</a> list all four plans;
            for a tour of the product itself, start on the <a href={PRODUCT_LINKS.home}>Growthify website</a>.
          </p>
        </section>

        <section aria-labelledby="start-here">
          <Heading as="h2" id="start-here">
            Start here
          </Heading>
          <GuideList guides={START_HERE} />
        </section>

        <section aria-labelledby="popular">
          <Heading as="h2" id="popular">
            Guides by topic
          </Heading>
          <GuideList guides={POPULAR_GUIDES} />
        </section>

        <HomeGuide />

        <section aria-labelledby="faq">
          <Heading as="h2" id="faq">
            Questions before you install
          </Heading>
          {HOME_FAQ.map((item) => (
            <div key={item.question} className={styles.faq}>
              <Heading as="h3">{item.question}</Heading>
              <p>{item.answer}</p>
            </div>
          ))}
        </section>

        <p className={styles.updated}>
          Last updated <time dateTime={HOME_UPDATED}>{longDate(HOME_UPDATED)}</time>. Built by{' '}
          <a href="https://aoneahsan.com/">Ahsan Mahmood</a> at <a href="https://zaions.com/">Zaions</a>.
        </p>
      </main>
    </Layout>
  );
}
