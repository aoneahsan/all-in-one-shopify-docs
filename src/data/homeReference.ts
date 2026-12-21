/**
 * The docs home page's reference lists: where each of the 16 modules is documented, a symptom-first troubleshooting
 * map, the developer ways in, the honest not-built list, and Growthify's glossary. Each row points at the page
 * these docs already carry for it; see `homeGuide.ts` for the setup path and concepts.
 */
import type { DocsRef } from './homeGuide';

export interface ModuleRow {
  name: string;
  plan: 'Free' | 'Pro' | 'Growth';
  does: string;
  docs: DocsRef;
}

/** The 16 entitlement modules, in plan order (modules/overview.md). */
export const MODULE_MAP: readonly ModuleRow[] = [
  { name: 'Popup Builder', plan: 'Free', does: 'Email capture, spin-to-win, exit intent, and announcement bars', docs: { to: '/modules/popups/', label: 'Popups' } },
  { name: 'Product Reviews', plan: 'Free', does: 'Ratings, the moderation queue, replies, and verified badges', docs: { to: '/modules/reviews/', label: 'Reviews' } },
  { name: 'Wishlist', plan: 'Free', does: 'Save for later, shareable lists, and recently viewed', docs: { to: '/modules/wishlist/', label: 'Wishlist' } },
  { name: 'Cookie Consent', plan: 'Free', does: 'Category consent, script blocking, and the audit log', docs: { to: '/modules/consent/', label: 'Consent' } },
  { name: 'Marketing & Conversion', plan: 'Free', does: 'Announcements, countdowns, social proof, and urgency badges', docs: { to: '/admin/features/', label: 'Admin features' } },
  { name: 'Merchandising', plan: 'Free', does: 'Comparison, videos, 360 views, swatches, size charts, and filters', docs: { to: '/admin/features/', label: 'Admin features' } },
  { name: 'Compliance & Gating', plan: 'Free', does: 'Age verification, pre-order forms, and a store locator', docs: { to: '/admin/features/', label: 'Admin features' } },
  { name: 'Product Bundles', plan: 'Pro', does: 'Quantity breaks, buy X get Y, and mix-and-match', docs: { to: '/modules/bundles/', label: 'Bundles' } },
  { name: 'Smart Cart', plan: 'Pro', does: 'The cart drawer, free-shipping bar, cross-sells, and add-ons', docs: { to: '/modules/cart/', label: 'Cart' } },
  { name: 'Fulfillment', plan: 'Pro', does: 'Shipping calculator, order tracking, returns, and delivery dates', docs: { to: '/admin/features/', label: 'Admin features' } },
  { name: 'Internationalization', plan: 'Pro', does: 'Multi-currency conversion and storefront translations', docs: { to: '/admin/features/', label: 'Admin features' } },
  { name: 'SEO Suite', plan: 'Pro', does: 'Meta tags, a sitemap, a blog feed, and SEO snapshots', docs: { to: '/admin/features/', label: 'Admin features' } },
  { name: 'Advanced Reports', plan: 'Growth', does: 'Usage meters, module funnels, and daily trends', docs: { to: '/modules/analytics-reports/', label: 'Analytics and reports' } },
  { name: 'AI Assistant', plan: 'Growth', does: 'Insights, forecasts, image alt text, and product enrichment', docs: { to: '/admin/billing-plans/', label: 'Billing plans' } },
  { name: 'B2B & Wholesale', plan: 'Growth', does: 'Wholesale tiers, B2B customer groups, and a tax calculator', docs: { to: '/admin/features/', label: 'Admin features' } },
  { name: 'Loyalty & Rewards', plan: 'Growth', does: 'A points program with tiered rewards', docs: { to: '/admin/features/', label: 'Admin features' } },
];

export const MODULE_MAP_NOTE =
  'Three more specs have their own pages without being separate entitlements: post-purchase upsells on the thank-you and order-status pages, OTP verification for cash-on-delivery orders, and the page builder\'s seven landing-page sections. Supplier sourcing has a page too.';

export const MORE_MODULE_PAGES: readonly DocsRef[] = [
  { to: '/modules/upsells/', label: 'Upsells after checkout' },
  { to: '/modules/otp-cod/', label: 'OTP and cash on delivery' },
  { to: '/modules/page-builder/', label: 'Page builder sections' },
  { to: '/modules/sourcing/', label: 'Supplier sourcing' },
];

export interface Symptom {
  symptom: string;
  cause: string;
  link: DocsRef;
}

/** Symptom first, the usual cause second, then the page. */
export const TROUBLESHOOTING: readonly Symptom[] = [
  {
    symptom: 'A block renders its frame but shows no data',
    cause: 'The Growthify app embed is off, or its app proxy prefix doesn\'t match the app\'s subpath. That one cause covers most reports.',
    link: { to: '/storefront/app-embed/', label: 'App embed' },
  },
  {
    symptom: '/apps/growthify/proxy answers 404',
    cause: 'Check in order: the embed is on, the prefix matches the subpath, and an app proxy exists pointing at the app root.',
    link: { to: '/storefront/app-proxy/', label: 'App proxy' },
  },
  {
    symptom: 'window.gfConfig is missing from the page source',
    cause: 'The embed is off or the theme wasn\'t saved after switching it on. Without it the loader never starts.',
    link: { to: '/getting-started/installation/', label: 'Verifying the install' },
  },
  {
    symptom: 'You can\'t find a block you read about',
    cause: 'Five body embeds and one head embed live under App embeds; the other 66 are under Add block inside a section. A vintage theme shows no section blocks at all.',
    link: { to: '/storefront/theme-blocks/', label: 'Theme blocks' },
  },
  {
    symptom: 'A module switched on, but the storefront looks the same',
    cause: 'Most modules render only through a block you place. Popups and the consent banner are the exceptions, and they need their app embed switched on.',
    link: { to: '/modules/overview/', label: 'How a module reaches a shopper' },
  },
  {
    symptom: 'A toggle names a plan instead of switching on',
    cause: 'Your plan doesn\'t include that module. Bundles, Smart Cart, Fulfillment, Internationalization, and SEO need Pro; Reports, AI, B2B, and Loyalty need Growth.',
    link: { to: '/admin/entitlements/', label: 'Entitlements' },
  },
  {
    symptom: 'Popups stopped showing partway through the month',
    cause: 'The plan\'s monthly view allowance for popups ran out. The action is refused with a 429 until the month rolls over; nothing is billed.',
    link: { to: '/admin/entitlements/', label: 'Usage ceilings' },
  },
  {
    symptom: 'The free-shipping bar and checkout disagree',
    cause: 'The bar shows the threshold you typed in the admin. Shopify\'s shipping settings decide what is charged, and nothing syncs the two.',
    link: { to: '/modules/cart/', label: 'Cart' },
  },
  {
    symptom: 'A bundle discount doesn\'t combine with a discount code',
    cause: 'Shopify\'s discount combination settings decide that, not Growthify. Test the combinations before a sale.',
    link: { to: '/modules/bundles/', label: 'Bundles' },
  },
  {
    symptom: 'Analytics still loads after a shopper rejects cookies',
    cause: 'The script isn\'t in a consent category. The banner can only hold back scripts you categorized.',
    link: { to: '/modules/consent/', label: 'Consent' },
  },
  {
    symptom: 'An AI action says to try again later',
    cause: 'Neither the free AI credit nor your own key is available right now, or the month\'s AI requests are used up.',
    link: { to: '/admin/billing-plans/', label: 'AI allowances' },
  },
];

export const DEVELOPER_WAYS: readonly { title: string; body: string; link: DocsRef }[] = [
  {
    title: 'An access key and the API',
    body: 'Made on the website dashboard under Other apps, for one store. It reaches only the parts you tick, and delete is a separate tick that starts off.',
    link: { to: '/developers/access-keys/', label: 'Access keys' },
  },
  {
    title: 'An assistant',
    body: 'Connect Claude or ChatGPT to one store and ask which popups are on, or have it draft replies to reviews. It asks before it deletes anything.',
    link: { to: '/developers/assistants/', label: 'Assistants' },
  },
  {
    title: 'Webhooks',
    body: 'Growthify sends a signed message to your server when, for example, a review arrives or a COD order is confirmed.',
    link: { to: '/developers/webhooks/', label: 'Webhooks' },
  },
  {
    title: 'A calendar feed',
    body: 'Google Calendar or Apple Calendar shows when campaigns send and sales start and end.',
    link: { to: '/developers/calendar-feeds/', label: 'Calendar feeds' },
  },
  {
    title: 'The read-only Merchant API v1',
    body: 'Bearer-key access to the store record, usage counters, published reviews, and per-product wishlist counts, at 60 requests a minute per key. It never returns a reviewer\'s email or who saved what.',
    link: { to: '/api/merchant-api-v1/', label: 'Merchant API v1' },
  },
];

export const DEVELOPER_NOTE =
  'Making, showing, or replacing a key or a webhook secret needs a sign-in from the last 10 minutes, and the six-digit code too when two-step sign-in is on. Shopper records such as subscribers and loyalty members can be read from outside but never changed or deleted.';

export const NOT_BUILT: readonly string[] = [
  'Photo and video reviews, and review-request emails after fulfillment.',
  'Back-in-stock or price-drop alerts from the wishlist itself, and merging a guest list into an account.',
  'Fixed product kits and variant-level bundles.',
  'The one-click post-purchase flow, upsell targeting rules, and upsell funnel reports.',
  'A custom report builder, scheduled reports, and file exports.',
  'IAB TCF 2.0 in the consent banner.',
  'Faire order sync and Syncee, which wait on partnership agreements.',
  'A free-form drag-and-drop page canvas.',
];

export const GLOSSARY: readonly { term: string; definition: string }[] = [
  { term: 'Module', definition: 'One of the 16 feature units a plan includes and you switch on or off. Modules share one install, one bill, and one admin.' },
  { term: 'Entitlement', definition: 'The row recording whether a store\'s plan includes a module (hasAccess) and whether it is switched on (isEnabled).' },
  { term: 'Modules hub', definition: 'The screen in the Growthify admin where modules are switched on and off.' },
  { term: 'App embed', definition: 'A theme-wide block under App embeds. The Growthify embed is the required one.' },
  { term: 'Section block', definition: 'One of the 66 blocks you place inside a section with Add block.' },
  { term: 'window.gfConfig', definition: 'The object the Growthify embed writes into every page: the proxy base, the shop domain, and the asset base.' },
  { term: 'Loader', definition: 'The 4,034-byte script that reads gfConfig and fetches a runtime for each enabled module.' },
  { term: 'App proxy', definition: 'The /apps/growthify path on your store domain that blocks call, signed by Shopify and checked by Growthify.' },
  { term: 'Storefront views', definition: 'The metered unit for most modules, counted per module per calendar month.' },
  { term: 'AI requests', definition: 'The metered unit for AI, one allowance per store per month.' },
  { term: 'Spark, Pulse, Surge', definition: 'The three AI levels a plan runs at.' },
  { term: 'Free AI credit', definition: 'Growthify\'s free AI credit, which pays for AI requests unless you add your own key.' },
  { term: 'Billing page', definition: 'Where a plan is changed or canceled; a canceled plan runs to the end of the period paid for.' },
  { term: 'Shopify Function', definition: 'Code Shopify runs inside its checkout. Growthify\'s bundle discounts are Shopify Functions.' },
  { term: 'Checkout UI extension', definition: 'The Shopify mechanism behind the thank-you and order-status blocks.' },
];
