/**
 * The docs home page's words, in one place so the page and its FAQPage JSON-LD read the same answers, and the
 * build-output contract (`plugins/seo-contract.mts`) can check the page against them.
 *
 * Facts come from the pages linked here and from the app's plan registry; nothing on this page is stated that a
 * linked page does not back up.
 */
import { APP_URL } from './publisher';

/** The day these words last changed. */
export const HOME_UPDATED = '2026-12-18';

export const HOME_TITLE = 'Install, modules and APIs for Shopify';
export const HOME_DESCRIPTION =
  'How to install Growthify on a Shopify store, what each of its 16 modules does, the 72 theme blocks, the storefront and merchant APIs, and the four plans.';

export const PRODUCT_LINKS = {
  home: `${APP_URL}/`,
  pricing: `${APP_URL}/pricing`,
} as const;

export interface GuideLink {
  to: string;
  title: string;
  text: string;
}

export const START_HERE: readonly GuideLink[] = [
  {
    to: '/intro/',
    title: 'What Growthify is',
    text: 'The 16 modules, who they are for, and which parts of the product are live today.',
  },
  {
    to: '/getting-started/installation/',
    title: 'Install Growthify and turn on the embed',
    text: 'The one step that is never optional, the scopes the app asks for, and how to check the install worked.',
  },
  {
    to: '/storefront/theme-blocks/',
    title: 'Place theme blocks',
    text: 'All 72 app blocks, grouped by the part of the theme they render in.',
  },
  {
    to: '/admin/billing-plans/',
    title: 'Pick a plan',
    text: 'What Free, Pro, Growth and Scale each allow, limit by limit.',
  },
];

export const POPULAR_GUIDES: readonly GuideLink[] = [
  {
    to: '/modules/overview/',
    title: 'The full module map',
    text: 'Which of the 16 modules run on the storefront, which live in the admin, and how each one is switched on.',
  },
  {
    to: '/modules/popups/',
    title: 'Popups and lead capture',
    text: 'Email capture, spin-to-win, exit intent and announcement bars, with targeting and frequency caps.',
  },
  {
    to: '/modules/reviews/',
    title: 'Product reviews and moderation',
    text: 'Star ratings, the moderation queue, merchant replies and verified-purchase badges.',
  },
  {
    to: '/modules/bundles/',
    title: 'Bundles and quantity breaks',
    text: 'Quantity breaks, BOGO and mix-and-match, priced at checkout by Shopify Functions.',
  },
  {
    to: '/modules/upsells/',
    title: 'Thank-you page upsells',
    text: 'Offers after the sale through checkout UI extensions, without touching the order already placed.',
  },
  {
    to: '/modules/page-builder/',
    title: 'Landing page sections',
    text: 'Hero, countdown, testimonials, FAQ and comparison sections you add in the theme editor.',
  },
  {
    to: '/getting-started/architecture/',
    title: 'How the pieces fit',
    text: 'The Remix backend, the theme app extension, the app proxy and the website, and why the storefront loads one loader.',
  },
  {
    to: '/getting-started/configuration/',
    title: 'Embed settings and the app proxy',
    text: 'The settings on the Growthify Embed and the proxy prefix and subpath the storefront calls through.',
  },
  {
    to: '/api/storefront-api/',
    title: 'The storefront API',
    text: 'The 55 JSON endpoints behind the Shopify app proxy, the guards each runs, and the usage headers they return.',
  },
  {
    to: '/api/webhooks/',
    title: 'Shopify webhooks and GDPR erasure',
    text: 'The ten topics Growthify subscribes to, what each handler writes, and why a failed erasure is retried.',
  },
  {
    to: '/developers/',
    title: 'Keys, assistants and webhooks for developers',
    text: "Reach one store's settings, reviews and reports from your own code, Claude or ChatGPT.",
  },
  {
    to: '/compare/',
    title: 'Moving from another Shopify app',
    text: 'What switching from 14 other apps involves, with their listed prices and the day we checked them.',
  },
];

export const HOME_FAQ: readonly { question: string; answer: string }[] = [
  {
    question: 'Can I install Growthify from the Shopify App Store today?',
    answer:
      "Not yet. The App Store listing hasn't been published, so these docs describe the install flow that applies once it is, and the development-store setup that works now.",
  },
  {
    question: 'Which Shopify themes does Growthify work with?',
    answer:
      'Section blocks need an Online Store 2.0 theme, because they are app blocks you place in the theme editor. A vintage theme can still run the app embed, but it cannot place section blocks.',
  },
  {
    question: 'Does Growthify edit my theme code?',
    answer:
      'No. Its blocks come from a theme app extension and live outside your theme files, and removing the app removes them.',
  },
  {
    question: 'What does Growthify cost?',
    answer:
      'Free is $0 a month. Pro is $29, Growth is $79 and Scale is $199 a month, each with a 14-day trial, billed through Shopify.',
  },
  {
    question: 'Where do I ask a question these docs do not answer?',
    answer:
      'Write to us from the contact page on the Growthify website. It reaches the people who build Growthify.',
  },
];
