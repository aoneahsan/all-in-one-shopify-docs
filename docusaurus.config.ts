import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { OTHER_PLATFORMS } from './src/data/platforms';
import { OWNER_KEYWORDS, publisherGraph, SITE_URL } from './src/data/publisher';
import docsFeed from './plugins/docs-feed';
import externalLinks from './plugins/external-links';
import localPaths from './plugins/local-paths';
import noGlobalHighlighter from './plugins/no-global-highlighter';
import reactApart from './plugins/react-apart';
import {lightCode} from './plugins/light-code';

// ---------------------------------------------------------------------------
// Growthify — Documentation site config
// Author: Ahsan Mahmood (https://aoneahsan.com)
// Product: Growthify — 16-module growth & conversion suite for Shopify
// App repo (private): https://github.com/aoneahsan/all-in-one-shopify
// ---------------------------------------------------------------------------

// Page counting. The ID comes from a git-ignored `.env` (see `.env.example`); without one nothing is counted.
try {
  process.loadEnvFile('.env');
} catch {
  // no .env: the site builds without page counting
}
const gaMeasurementId = process.env.GA_MEASUREMENT_ID?.trim() ?? '';

const config: Config = {
  title: 'Growthify Docs',
  tagline: 'One embedded Shopify app: popups, reviews, bundles, cart upsells, consent, analytics & more.',
  favicon: 'img/favicon.svg',

  url: SITE_URL,
  baseUrl: '/',

  organizationName: 'aoneahsan',
  projectName: 'all-in-one-shopify-docs',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'warn',

  // One publisher graph per page (Person, Zaions, the app with its real plans, this site), the same `@id`s the
  // app's prerendered pages use: src/data/publisher.ts.
  headTags: [
    {
      tagName: 'meta',
      attributes: { name: 'application-name', content: 'Growthify Docs' },
    },
    {
      tagName: 'meta',
      attributes: { name: 'theme-color', content: '#6366f1' },
    },
    {
      tagName: 'script',
      attributes: { type: 'application/ld+json' },
      innerHTML: JSON.stringify(publisherGraph()),
    },
  ],

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // GitHub Pages serves `<route>/index.html`, so the slashed URL is the one form that answers 200 directly; the
  // slashless one 301s to it (owner decision 2026-11-27, SA-P26). `plugins/seo-contract.mts` fails the build
  // otherwise.
  trailingSlash: true,

  clientModules: ['./src/clientModules/pageCount.ts', './src/clientModules/quietPrefetch.ts', './src/clientModules/wholePageForLinks.ts'],
  plugins: [
    reactApart,
    noGlobalHighlighter,
    docsFeed,
    localPaths,
    // The author page moved to the one URL every Zaions product uses; the old address keeps working.
    ['@docusaurus/plugin-client-redirects', { redirects: [
      { from: '/about-the-author', to: '/about-developer/' },
      // Shopify stopped offering Wooview on 2026-12-20; its guide is retired (docs/compare/index.md says so).
      { from: '/compare/wooview', to: '/compare/' },
    ] }],
  ],

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  customFields: { pageCount: { id: gaMeasurementId } },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal files docs/MANUAL-TASKS.md and docs/PACKAGES.md. Keep the path (the
          // global rule fixes it) but never publish it — this repo is public.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            'PACKAGES.md',
            'search-consoles/**',
          ],
          routeBasePath: '/',
          editUrl: 'https://github.com/aoneahsan/all-in-one-shopify-docs/edit/main/',
          showLastUpdateTime: true,
          breadcrumbs: true,
          rehypePlugins: [externalLinks],
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        sitemap: {
          changefreq: 'weekly',
          priority: 0.7,
          lastmod: 'date',
          // /feed/ and /sitemap/ list every page and have no source file of their own, so each changes when the
          // newest page does: they take that page's date instead of none.
          createSitemapItems: async ({ defaultCreateSitemapItems, ...params }) => {
            const items = await defaultCreateSitemapItems(params);
            const newest = items.map((item) => item.lastmod ?? '').sort().at(-1);
            return items.map((item) =>
              !item.lastmod && newest && /\/(feed|sitemap)\/$/.test(item.url) ? { ...item, lastmod: newest } : item,
            );
          },
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.svg',
    metadata: [
      { name: 'yandex-verification', content: 'bfb02722189028cf' },
      {
        name: 'description',
        content:
          'Growthify documentation — a 16-module growth & conversion suite for Shopify (popups, reviews, bundles, cart upsells, consent, analytics, SEO, OTP/COD, page builder, sourcing) in one embedded app. By Ahsan Mahmood.',
      },
      {
        name: 'keywords',
        content:
          `shopify app, conversion suite, shopify popups, product reviews, bundle discounts, cart upsell, cookie consent gdpr, shopify analytics, theme app extension, app proxy, remix shopify app, all-in-one shopify, growthify, ${OWNER_KEYWORDS}`,
      },
      { name: 'author', content: 'Ahsan Mahmood' },
      { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:creator', content: '@aoneahsan' },
      { name: 'twitter:site', content: '@aoneahsan' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: 'Growthify Docs' },
      { property: 'og:locale', content: 'en_US' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'article:author', content: 'Ahsan Mahmood' },
    ],
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    docs: {
      sidebar: { hideable: true, autoCollapseCategories: true },
    },
    navbar: {
      title: 'Growthify',
      logo: {
        alt: 'Growthify logo',
        src: 'img/logo.svg',
        srcDark: 'img/logo.svg',
        width: 32,
        height: 32,
      },
      items: [
        { type: 'docSidebar', sidebarId: 'mainSidebar', position: 'left', label: 'Docs' },
        { to: '/getting-started/installation/', label: 'Get Started', position: 'left' },
        { to: '/modules/overview/', label: 'Modules', position: 'left' },
        { to: '/developers/', label: 'Developers', position: 'left' },
        {
          type: 'dropdown',
          label: 'Get Growthify',
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: platform.name, href: platform.href })),
            { label: 'All apps', to: '/apps/' },
          ],
        },
        { to: '/about-developer/', label: 'About the developer', position: 'right' },
        { href: 'https://github.com/aoneahsan/all-in-one-shopify-docs', label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get Growthify',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({ label: platform.name, href: platform.href })),
            { label: 'All apps', to: '/apps/' },
          ],
        },
        {
          title: 'Documentation',
          items: [
            { label: 'Introduction', to: '/intro/' },
            { label: 'Installation', to: '/getting-started/installation/' },
            { label: 'Modules overview', to: '/modules/overview/' },
            { label: 'Storefront blocks', to: '/storefront/theme-blocks/' },
            { label: 'Storefront API', to: '/api/storefront-api/' },
            { label: 'Developers', to: '/developers/' },
          ],
        },
        {
          title: 'Product',
          items: [
            { label: 'Growthify home', href: 'https://growthify.aoneahsan.com/' },
            { label: 'Pricing', href: 'https://growthify.aoneahsan.com/pricing' },
            { label: 'Install Growthify', to: '/getting-started/installation/' },
            { label: 'What changed (feed)', to: '/feed/' },
            { label: 'Every page (sitemap)', to: '/sitemap/' },
            { label: 'Products from Zaions', to: '/ecosystem/' },
            { label: 'Privacy', to: '/legal/privacy/' },
            { label: 'Terms', to: '/legal/terms/' },
          ],
        },
        {
          title: 'Built by Ahsan Mahmood',
          items: [
            { label: 'About the developer', to: '/about-developer/' },
            { label: 'aoneahsan.com', href: 'https://aoneahsan.com' },
            { label: 'The Growthify project page', href: 'https://aoneahsan.com/projects/com.aoneahsan.growthify' },
            { label: 'LinkedIn', href: 'https://linkedin.com/in/aoneahsan' },
            { label: 'GitHub', href: 'https://github.com/aoneahsan' },
            { label: 'npm packages', href: 'https://www.npmjs.com/~aoneahsan' },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Growthify · Growthify — developed with love by the Zaions team.`,
    },
    prism: {
      theme: lightCode,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'typescript', 'sql', 'diff'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
