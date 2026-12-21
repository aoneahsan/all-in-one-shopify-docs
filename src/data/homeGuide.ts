/**
 * The docs home page's long-form guide: the setup path, a first task done end to end, the ideas the rest of the
 * docs lean on, the module map, limits, a troubleshooting map, the developer ways in, and a glossary.
 *
 * Written for someone setting Growthify up, not as a copy of the website home. Every line restates a page these
 * docs already carry (each entry links it), so nothing here is a new claim: installation, configuration, app-embed,
 * theme-blocks, app-proxy, modules/*, admin/billing-plans, admin/entitlements, api/*, developers/*.
 */

export interface DocsRef {
  to: string;
  label: string;
}

export interface Step {
  title: string;
  body: string;
  link?: DocsRef;
}

export interface Concept {
  id: string;
  title: string;
  paragraphs: readonly string[];
  link: DocsRef;
}

export const GUIDE_INTRO =
  "This page is the short way through the long docs. Follow the setup path once, do the first task below to prove everything is wired, and keep the troubleshooting map for the day a block shows nothing. Each step names the page that covers it in full.";

export const SETUP_STEPS: readonly Step[] = [
  {
    title: 'Check your theme first',
    body: "Section blocks need an Online Store 2.0 theme, because they are app blocks you place in the theme editor. A vintage theme can still run the app embeds, so the consent banner and popups work, but it can't place section blocks such as the review carousel.",
    link: { to: '/getting-started/installation/', label: 'Before you start, in the install guide' },
  },
  {
    title: 'Install the app and approve its scopes',
    body: 'Growthify asks for seven scopes: read_products, write_products, read_orders, write_orders, read_customers, read_themes, and write_themes. Two of them, read_orders and read_customers, are Protected Customer Data under Shopify\'s rules. The App Store listing isn\'t published yet, so for now the install runs on a development store.',
    link: { to: '/admin/entitlements/', label: 'Why each scope is requested' },
  },
  {
    title: 'Pick a plan',
    body: 'Every store starts on Free, which never expires. Pro, Growth, and Scale each carry a 14-day trial and are billed through Shopify App Subscriptions, so the charge lands on your Shopify invoice and Growthify never sees card details.',
    link: { to: '/admin/billing-plans/', label: 'The four plans, limit by limit' },
  },
  {
    title: 'Turn on the Growthify app embed',
    body: 'In Online Store, Themes, Customize, App embeds, switch on Growthify and save. This is the one step you can\'t skip. The embed defines window.gfConfig and starts the loader, and every other block depends on it.',
    link: { to: '/storefront/app-embed/', label: 'What the app embed does' },
  },
  {
    title: 'Check that the storefront can reach Growthify',
    body: 'View the source of any storefront page and find window.gfConfig with an appUrl of /apps/growthify. Then open https://<your-store>/apps/growthify/proxy. It should answer with JSON. A 404 there means the app proxy isn\'t resolving.',
    link: { to: '/storefront/app-proxy/', label: 'How the app proxy works' },
  },
  {
    title: 'Switch on the modules you want',
    body: 'Open Growthify from the Apps menu in your Shopify admin and go to the Modules hub. The seven Free modules start switched on. Modules your plan adds arrive switched off, so an upgrade never changes your storefront until you enable something.',
    link: { to: '/modules/overview/', label: 'The module overview' },
  },
  {
    title: 'Place the blocks where they belong',
    body: 'Back in the theme editor, add Growthify blocks with Add block inside a section: a review carousel under the product description, a wishlist button by the price, a cart drawer. Site-wide features such as Popup Widget and Cookie Consent Banner are app embeds you switch on instead of placing.',
    link: { to: '/storefront/theme-blocks/', label: 'All 72 theme blocks' },
  },
  {
    title: 'Configure each module in the Growthify admin',
    body: 'Popup triggers, review moderation, the cart threshold, and consent categories all live in the admin, not the theme editor. The embed only connects the storefront to the server, so a settings change never needs a theme edit or a redeploy.',
    link: { to: '/getting-started/configuration/', label: 'Configuration' },
  },
];

export const FIRST_TASK = {
  lead: 'A popup is the quickest thing to prove end to end, because it touches every layer: the plan, the module, the embed, the admin, and the storefront. It runs on Free.',
  steps: [
    {
      title: 'Confirm the module is on',
      body: 'In the Modules hub, Popup Builder should already be enabled on a new install. If it shows as available but off, switch it on. Those are two separate facts, and the Merchant API reports them separately as hasAccess and isEnabled.',
    },
    {
      title: 'Switch on Popup Widget',
      body: 'In the theme editor\'s App embeds panel, turn on Popup Widget next to Growthify. It\'s a body embed, so there is no position to choose; it applies across the theme.',
    },
    {
      title: 'Build the popup in the admin',
      body: 'Choose a type, such as a modal for email capture or a slide-in that interrupts less. Pick one trigger: a time delay, a scroll percentage, or exit intent. Exit intent needs a mouse pointer, so for phones choose time or scroll and use device targeting.',
    },
    {
      title: 'Add fields and a cap',
      body: 'Add an email field and mark it required; add a consent checkbox if you collect marketing consent. Then set a frequency cap so a shopper who closes the popup isn\'t shown it again on every page.',
    },
    {
      title: 'See it on the storefront',
      body: 'Open the storefront in a private window, on a page the targeting includes, and meet the trigger. Submit a test address and check it appears against your shop in the admin. If you connected an email provider, it syncs there too.',
    },
  ] as readonly Step[],
  after: 'Free allows one active popup, and popup views count against 10,000 a month on Free. Once that passes, popups pause until the month rolls over, and nothing else on the store stops.',
  link: { to: '/modules/popups/', label: 'Everything the popups module does' } as DocsRef,
};

export const CONCEPTS: readonly Concept[] = [
  {
    id: 'concept-modules',
    title: 'Modules: access and switch are two facts',
    paragraphs: [
      'A module is the unit Growthify gates, loads, and bills by plan. There are 16 of them, and each gets an entitlement row when a store installs. An entitlement records two things: whether the plan includes the module, and whether you switched it on.',
      'Elsewhere in these docs you will also see 15 numbered module specifications. That list is the engineering one. It includes the platform and the loader, which no plan can withhold, while the 16-module list includes groups such as Marketing and Merchandising that span several specs.',
    ],
    link: { to: '/modules/overview/', label: 'The two module lists, side by side' },
  },
  {
    id: 'concept-embed',
    title: 'The embed is the wiring, not the settings',
    paragraphs: [
      'Six Growthify entries live under App embeds: Growthify itself, four feature embeds (Popup Widget, Smart Cart Drawer, Cookie Consent Banner, Age Verification), and SEO Meta Tags & Schema in the head. Only the first is required, and the other five do nothing without it.',
      'The Growthify embed has two settings, the app proxy prefix (default growthify) and debug logging (default off). Everything else a module needs comes from the admin at runtime.',
    ],
    link: { to: '/getting-started/configuration/', label: 'Embed settings and the proxy' },
  },
  {
    id: 'concept-weight',
    title: 'What a page actually loads',
    paragraphs: [
      'Every storefront page loads two files: growthify-embed.js at 1,095 bytes and loader.js at 4,034 bytes, roughly 5 KB before compression. The loader then fetches one runtime per module you enabled, and each placed block loads its own asset if it has one.',
      'A block you never place is never requested. Several section blocks, including the review carousel and the seven page-builder sections, are pure Liquid and ship no JavaScript.',
    ],
    link: { to: '/storefront/theme-blocks/', label: 'Weight, block by block' },
  },
  {
    id: 'concept-proxy',
    title: 'Every storefront call goes through your own domain',
    paragraphs: [
      'Blocks never call Growthify\'s server directly. They call /apps/growthify on your store, Shopify forwards the request, and Growthify checks Shopify\'s HMAC-SHA256 signature before reading anything. The proxy allows 60 requests a minute per shop, IP, and route by default, and fewer on writes.',
      'The prefix in the embed setting and the subpath of the app\'s proxy must match. When they don\'t, every block renders and then finds nobody to ask.',
    ],
    link: { to: '/storefront/app-proxy/', label: 'The app proxy, in full' },
  },
  {
    id: 'concept-metering',
    title: 'Limits are counted per module, per calendar month',
    paragraphs: [
      'Six kinds of event are counted: view, submission, api_call, ai_generation, export, and import. Views are counted per metered module, not pooled, so spending popup views doesn\'t touch review views. Counters reset on the first day of each calendar month.',
      'At 80% of an allowance, responses carry a usage-warning header. At 100%, the counted action is refused with a 429 and a usage_limit_exceeded body until the month rolls over. Nothing is billed for going over. Cookie consent and compliance gating are never metered on views.',
    ],
    link: { to: '/admin/entitlements/', label: 'Usage ceilings and plan changes' },
  },
  {
    id: 'concept-ai',
    title: 'AI runs on a free credit, or on your own key',
    paragraphs: [
      'Every plan includes AI requests on Growthify\'s free AI credit: 100 a month on Free, 1,000 on Pro, 10,000 on Growth, and 50,000 on Scale, shared by every AI feature in the store. Free runs at the Spark level, Scale at Surge, and Pro and Growth at Pulse, moving to Surge after 3 paid months in a row.',
      'Add your own OpenAI or Anthropic key and its requests aren\'t counted. With neither available, AI pauses and says when to try again.',
    ],
    link: { to: '/admin/billing-plans/', label: 'AI allowances by plan' },
  },
];
