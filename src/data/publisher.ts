/**
 * Who publishes Growthify, as the schema.org graph every docs page carries in its head.
 *
 * 🔴 Person and Organization are copied from `projects-finalization-record/ecosystem/owner-profile.json`
 * (lastUpdated 2026-11-27) and match the app's `apps/web/src/config/publisher.ts`, so both Growthify hosts name the
 * same person with the same `@id`. The plans mirror the app's `packages/shared-utils/src/plan-registry.ts`
 * (Free $0, Pro $29, Growth $79, Scale $199 a month); a price change there must land here in the same task, and
 * `plugins/seo-contract.mts` checks these offers against the plans table in `docs/admin/billing-plans.md`.
 */
export const SITE_URL = 'https://growthify-docs.aoneahsan.com';
export const APP_URL = 'https://growthify.aoneahsan.com';
export const PERSON_ID = 'https://aoneahsan.com/#person';
export const ORGANIZATION_ID = 'https://zaions.com/#organization';

/** The owner's profiles, verbatim from owner-profile.json `person.sameAs`. */
export const PERSON_SAME_AS = [
  'https://aoneahsan.com',
  'https://zaions.com',
  'https://github.com/aoneahsan',
  'https://www.linkedin.com/in/aoneahsan',
  'https://www.npmjs.com/~aoneahsan',
  'https://www.upwork.com/freelancers/aoneahsan',
  'https://orcid.org/0009-0006-2311-8687',
] as const;

/** Metadata keywords from owner-profile.json, joined with Growthify's own. Never rendered as body text. */
export const OWNER_KEYWORDS =
  'ahsan, ahsan mahmood, a1, aone, aoneahsan, a1ahsan, zaions, aoneahsan.com, zaions.com, ahsan projects, zaions projects, zaions products, ahsan products';

export const PLANS = [
  { name: 'Free', priceUsd: 0 },
  { name: 'Pro', priceUsd: 29 },
  { name: 'Growth', priceUsd: 79 },
  { name: 'Scale', priceUsd: 199 },
] as const;

/** The Person, Organization, SoftwareApplication and WebSite nodes. */
export function publisherGraph(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Ahsan Mahmood',
        alternateName: ['Ahsan', 'aoneahsan', 'a1ahsan', 'A1 Ahsan', 'AOne Ahsan'],
        url: 'https://aoneahsan.com',
        jobTitle: 'Founder and developer, Zaions',
        worksFor: { '@id': ORGANIZATION_ID },
        sameAs: [...PERSON_SAME_AS],
      },
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: 'Zaions',
        alternateName: ['Zaions products', 'Zaions projects'],
        url: 'https://zaions.com',
        logo: 'https://zaions.com/assets/logos/zaions-mark.png',
        founder: { '@id': PERSON_ID },
        sameAs: ['https://zaions.com', 'https://github.com/aoneahsan'],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${APP_URL}/#software`,
        name: 'Growthify',
        url: `${APP_URL}/`,
        description:
          'One Shopify app with 16 modules for popups, reviews, wishlists, bundles, cart upsells, cookie consent and reports, on one Shopify bill.',
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Shopify app',
        operatingSystem: 'Web (Shopify admin and Online Store 2.0 themes)',
        author: { '@id': PERSON_ID },
        publisher: { '@id': ORGANIZATION_ID },
        sameAs: [`${SITE_URL}/`],
        offers: PLANS.map((plan) => ({
          '@type': 'Offer',
          name: `${plan.name} plan`,
          price: String(plan.priceUsd),
          priceCurrency: 'USD',
          url: `${APP_URL}/pricing`,
          ...(plan.priceUsd > 0
            ? {
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  price: String(plan.priceUsd),
                  priceCurrency: 'USD',
                  unitCode: 'MON',
                },
              }
            : {}),
        })),
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Growthify documentation',
        url: `${SITE_URL}/`,
        inLanguage: 'en',
        about: { '@id': `${APP_URL}/#software` },
        author: { '@id': PERSON_ID },
        publisher: { '@id': ORGANIZATION_ID },
      },
    ],
  };
}
