/**
 * The build-output SEO contract (all-in-one-shopify-docs#1, projects-finalization-record#2; SA-P24, P26, P29, P30):
 * the build fails instead of a search console finding it a month later. `yarn build` runs it last
 * (`yarn seo:contract`) on the files GitHub Pages will serve: a separate step, because Docusaurus runs plugins'
 * `postBuild` hooks concurrently and the feed would not exist yet inside one.
 *
 * - `trailingSlash: true` and `onBrokenLinks: 'throw'`; every page is `<route>/index.html` (SA-P26).
 * - Every page: one `<title>`, one description, one slashed self-canonical, no `noindex` but the 404 page, the
 *   publisher graph (Person, Zaions, Growthify with the plans in `docs/admin/billing-plans.md`), every JSON-LD block
 *   parses, no SearchAction, internal links in the slashed form, third-party links `nofollow`, ours do-follow.
 * - `sitemap.xml` lists exactly the canonical pages; `feed.xml` is valid RSS 2.0 of canonical pages.
 * - The home page: at least 500 words, links to the product home, its pricing page and the install guide, a
 *   FAQPage matching its visible questions, a last-updated date; "More from Zaions" on every page.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ownPropertyTest, type RosterLinks } from '../src/data/linkPolicy.ts';
import { PERSON_ID, PERSON_SAME_AS, PLANS, SITE_URL } from '../src/data/publisher.ts';

const PAGE_EXCEPTIONS = new Set(['404.html']);
const PROJECT_PAGE_URL = 'https://aoneahsan.com/projects/com.aoneahsan.growthify';

function htmlFiles(dir: string, base = dir): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full, base);
    return entry.name.endsWith('.html') ? [path.relative(base, full).split(path.sep).join('/')] : [];
  });
}

const count = (html: string, pattern: RegExp): number => html.match(pattern)?.length ?? 0;

function jsonLdNodes(html: string): Record<string, unknown>[] | null {
  const nodes: Record<string, unknown>[] = [];
  for (const [, json = ''] of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const parsed = JSON.parse(json) as { '@graph'?: Record<string, unknown>[] };
      nodes.push(...(parsed['@graph'] ?? [parsed as Record<string, unknown>]));
    } catch {
      return null;
    }
  }
  return nodes;
}

/** Words a reader sees: no head, script, style, svg or noscript. */
function visibleWords(html: string): number {
  return html
    .replace(/<head>[\s\S]*?<\/head>/, ' ')
    .replace(/<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .split(/\s+/)
    .filter((word) => /[a-z0-9]/i.test(word)).length;
}

/**
 * Checks one built page.
 *
 * @param html - the page's HTML
 * @param file - its path relative to `build/`
 * @param isOwn - the link-law predicate
 * @returns the problems found, empty when the page passes
 */
export function pageProblems(html: string, file: string, isOwn: (href: string) => boolean): string[] {
  if (PAGE_EXCEPTIONS.has(file)) return [];
  const problems: string[] = [];
  const titles = count(html, /<title[\s>]/g);
  const descriptions = count(html, /<meta[^>]+name=["']?description["']?[\s>/]/g);
  const canonicals = [...html.matchAll(/<link[^>]+rel=["']?canonical["']?[^>]*>/g)];
  if (titles !== 1) problems.push(`${titles} <title> tags`);
  if (descriptions !== 1) problems.push(`${descriptions} meta descriptions`);
  if (canonicals.length !== 1) problems.push(`${canonicals.length} canonicals`);
  const canonical = /href=["']?([^"'\s>]+)/.exec(canonicals[0]?.[0] ?? '')?.[1] ?? '';
  const expected = `${SITE_URL}/${file.replace(/index\.html$/, '')}`;
  if (canonicals.length === 1 && canonical !== expected) problems.push(`canonical ${canonical} is not ${expected}`);
  if (/<meta[^>]+name=["']?robots["']?[^>]+noindex/i.test(html)) problems.push('noindex on a public page');
  if (html.includes('SearchAction')) problems.push('SearchAction with no search route');
  const nodes = jsonLdNodes(html);
  if (!nodes) {
    problems.push('a JSON-LD block does not parse');
  } else {
    const person = nodes.find((node) => node['@id'] === PERSON_ID);
    if (!person || JSON.stringify(person.sameAs) !== JSON.stringify(PERSON_SAME_AS)) problems.push('no Person graph');
    if (!nodes.some((node) => node['@type'] === 'Organization' && node.name === 'Zaions')) problems.push('no Zaions');
    const app = nodes.find((node) => node['@type'] === 'SoftwareApplication') as { offers?: unknown } | undefined;
    const offers = Array.isArray(app?.offers) ? (app.offers as { price: string }[]) : [];
    const prices = offers.map((offer) => offer.price).join(',');
    if (prices !== PLANS.map((plan) => String(plan.priceUsd)).join(',')) problems.push(`offers ${prices} differ from the plans`);
  }
  if (!html.includes('id="more-from-zaions"') && !file.startsWith('ecosystem/')) problems.push('no "More from Zaions"');
  // Search-audit "raise indexing odds", part 3: every page links Growthify's aoneahsan.com project page (footer).
  if (!html.includes(`href="${PROJECT_PAGE_URL}"`) && !html.includes(`href=${PROJECT_PAGE_URL}`)) problems.push('no link to the Growthify project page');
  // Anchors inside inline scripts (Docusaurus's own "site did not load" banner) are not links on the page.
  const markup = html.replace(/<script\b[\s\S]*?<\/script>/g, ' ');
  for (const [anchor, href = ''] of markup.matchAll(/<a\b[^>]*href="([^"#]+)[^"]*"[^>]*>/g)) {
    if (href.startsWith('/') && !href.endsWith('/') && !/\.[a-z]+$/.test(href)) problems.push(`slashless link ${href}`);
    if (!/^https?:\/\//.test(href)) continue;
    const nofollow = /rel="[^"]*nofollow/.test(anchor);
    if (isOwn(href) === nofollow) problems.push(`${href} ${nofollow ? 'is' : 'is not'} nofollow`);
    if (href.startsWith(`${SITE_URL}/`) && !href.endsWith('/') && !/\.[a-z]+$/.test(href)) problems.push(`slashless link ${href}`);
  }
  return [...new Set(problems)].map((problem) => `${file}: ${problem}`);
}

/**
 * Checks the whole build.
 *
 * @param siteDir - the docs repo root
 * @returns every problem found
 */
export function buildProblems(siteDir: string): string[] {
  const config = readFileSync(path.join(siteDir, 'docusaurus.config.ts'), 'utf8');
  const buildDir = path.join(siteDir, 'build');
  const problems: string[] = [];
  if (!/^\s*trailingSlash: true,/m.test(config)) problems.push('trailingSlash must be true: GitHub Pages 404s the slashed form otherwise');
  if (!/^\s*onBrokenLinks: 'throw',/m.test(config)) problems.push("onBrokenLinks must be 'throw'");
  const roster = JSON.parse(readFileSync(path.join(siteDir, 'src/data/ecosystem.json'), 'utf8')) as RosterLinks;
  const isOwn = ownPropertyTest(roster);
  const plansTable = readFileSync(path.join(siteDir, 'docs/admin/billing-plans.md'), 'utf8');
  const tablePrices = /\| Price per month \| ([^\n]+) \|/.exec(plansTable)?.[1]?.split('|').map((cell) => cell.trim().replace('$', ''));
  if (tablePrices?.join(',') !== PLANS.map((plan) => String(plan.priceUsd)).join(',')) {
    problems.push(`publisher.ts plans differ from docs/admin/billing-plans.md (${tablePrices?.join(',')})`);
  }
  /* A moved page leaves a client redirect behind (`@docusaurus/plugin-client-redirects`): not a page of its own, so
     it is never in the sitemap, but it must lead to one that was built. */
  const redirectTo = (file: string): string | undefined =>
    /<meta http-equiv="refresh" content="0; url=([^"]+)">/.exec(readFileSync(path.join(buildDir, file), 'utf8'))?.[1];
  const all = htmlFiles(buildDir).filter((file) => !PAGE_EXCEPTIONS.has(file));
  const pages = all.filter((file) => !redirectTo(file));
  for (const file of all.filter((f) => redirectTo(f))) {
    const target = redirectTo(file) ?? '';
    if (!target.startsWith('/') || !existsSync(path.join(buildDir, target, 'index.html'))) problems.push(`${file}: redirects to ${target}, which is not a built page`);
  }
  for (const file of pages) {
    if (!file.endsWith('index.html')) problems.push(`${file}: a page outside <route>/index.html is a 404 for its slashed address`);
    problems.push(...pageProblems(readFileSync(path.join(buildDir, file), 'utf8'), file, isOwn));
  }
  const canonicals = new Set(pages.map((file) => `${SITE_URL}/${file.replace(/index\.html$/, '')}`));
  const locs = [...readFileSync(path.join(buildDir, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] ?? '');
  for (const loc of locs) if (!canonicals.has(loc)) problems.push(`sitemap: ${loc} is not a built page's canonical`);
  for (const canonical of canonicals) if (!locs.includes(canonical)) problems.push(`sitemap: ${canonical} is missing`);

  const feedPath = path.join(buildDir, 'feed.xml');
  if (!existsSync(feedPath)) {
    problems.push('feed.xml was not written');
  } else {
    const feed = readFileSync(feedPath, 'utf8');
    if (!/<rss version="2\.0"/.test(feed)) problems.push('feed.xml is not RSS 2.0');
    const items = [...feed.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1] ?? '');
    if (items.length === 0 || items.length > 50) problems.push(`feed.xml has ${items.length} items`);
    const dates: number[] = [];
    for (const item of items) {
      for (const field of ['title', 'link', 'guid', 'pubDate', 'description']) {
        if (!new RegExp(`<${field}[ >]`).test(item)) problems.push(`feed item without <${field}>`);
      }
      const link = /<link>([^<]+)<\/link>/.exec(item)?.[1] ?? '';
      if (!canonicals.has(link)) problems.push(`feed: ${link} is not a built page's canonical`);
      dates.push(Date.parse(/<pubDate>([^<]+)<\/pubDate>/.exec(item)?.[1] ?? ''));
    }
    if (dates.some((date, i) => Number.isNaN(date) || (i > 0 && date > (dates[i - 1] ?? 0)))) problems.push('feed is not newest first');
    if (!existsSync(path.join(buildDir, 'feed/index.html'))) problems.push('no /feed/ page');
  }

  const home = readFileSync(path.join(buildDir, 'index.html'), 'utf8');
  const words = visibleWords(home);
  if (words < 500) problems.push(`home: ${words} visible words, needs 500`);
  for (const href of ['https://growthify.aoneahsan.com/', 'https://growthify.aoneahsan.com/pricing', '/getting-started/installation/', '/ecosystem/', 'https://aoneahsan.com/']) {
    if (!home.includes(`href="${href}"`)) problems.push(`home: no link to ${href}`);
  }
  const faq = (jsonLdNodes(home) ?? []).find((node) => node['@type'] === 'FAQPage') as { mainEntity?: { name: string }[] } | undefined;
  const questions = faq?.mainEntity ?? [];
  if (questions.length < 4) problems.push('home: FAQPage needs 4 to 6 questions');
  for (const question of questions) {
    if (!home.includes(question.name.replace(/'/g, '&#x27;')) && !home.includes(question.name)) problems.push(`home: FAQ "${question.name}" is not on the page`);
  }
  if (!/Last updated <time dateTime="\d{4}-\d{2}-\d{2}"|Last updated <time datetime="\d{4}-\d{2}-\d{2}"/.test(home)) problems.push('home: no last-updated date');
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const problems = buildProblems(siteDir);
  if (problems.length > 0) {
    process.stderr.write(`seo-contract: ${problems.length} problem(s)\n${problems.slice(0, 80).join('\n')}\n`);
    process.exit(1);
  }
  process.stdout.write('seo-contract: build passes\n');
}
