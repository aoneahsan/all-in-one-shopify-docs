# Search console fix log: growthify-docs.aoneahsan.com

Newest entry first. Format: `aoneahsan-cccs-search-issue-remediation` (references/templates.md). This folder is
excluded from the published site (`docusaurus.config.ts` docs `exclude`).

## Lighter first load · 2026-12-23

Status: live, gh-pages c61df788 (main ca3697e); 4 files on the live site equal the build.

SEO-33 and SEO-34, the speed checks. The home page's start-up script goes from 502,402 to 404,928 bytes: React sits in its own file, the code highlighter loads with the first code block, and links on screen are fetched one at a time. Long pages lay out their lower blocks as they come near, and a section link lays out the whole page first so it lands on its heading. Text links are underlined and the light code colours reach 4.5:1.

## 2026-12-20 — "Moving from" guides: rival facts checked again

Status: live since 2026-12-20, commit `e87e20d`, gh-pages `b75f409b`. Seen at 1440 and 390; live pages match the build; IndexNow 200.

**Why.** The prices and feature rows on the compare guides were last read on 2026-11-07, past the 30-day limit.

**Fix.** Thirteen guides now carry December 20, 2026. Growave's and Yotpo's Shopify listings read "not currently available", so both guides take their plans from the maker's own pricing page, link to it, and show No in the App Store row. Growave gains its $999 Unlimited plan and loses "free up to 200 orders". Yotpo's Pro is $169 a month at up to 500 orders, with a line explaining that the earlier $119 was a smaller tier. Omnisend's two paid rows note the 30% off the first 3 months offer beside the usual price. Wooview's listing is also unavailable and its own site shows no prices, so its guide keeps the November 7 rows and says so in its second paragraph. The index explains why its date is still November 7.

**Retest.** Open `/compare/growave`: five plan rows sourced to growave.io, nofollow. Open `/compare/wooview`: the December 20 note sits under the first paragraph.

**Live proof.** See the status line.

## 2026-12-19 — "More from Zaions" in the owner's order

The vendored roster follows the owner's order of 2026-12-19 (`projects-finalization-record` commit `18807c9`). The band before the footer shows every product with a `mainOrder`, lowest number first, without this host's own product. `/ecosystem` shows every product, main ones first, then the rest by id. aoneahsan.com (button "Visit aoneahsan.com") and SlackVault joined the list, each with a line written for this site.

The build's contract counts the band's followed product links, so a short or missing band stops the build. Retest: open the home page without scripts and compare the band with the roster's `mainOrder`.

## 2026-12-19 — aoneahsan/all-in-one-shopify-docs#1 (raise indexing odds, part 3): link to the aoneahsan.com project page

**Why.** The search audit's "raise indexing odds" box asks that product, docs and the aoneahsan.com project page link each other both ways with descriptive anchors. The project page (`https://aoneahsan.com/projects/com.aoneahsan.growthify`, 200) had no link back from the docs.

**Fix.** Footer column "Built by Ahsan Mahmood": item "The Growthify project page" (`docusaurus.config.ts:203`), so every page carries it. Do-follow (aoneahsan.com is own in `src/data/linkPolicy.ts`).

**Contract.** `plugins/seo-contract.mts:22` + `pageProblems` require the href on every built page. Removing it from `build/about-the-author/index.html` fails ("about-the-author/index.html: no link to the Growthify project page", exit 1); restored, "seo-contract: build passes".

**Live proof.** live 2026-12-20 (gh-pages).

## More from Zaions: lines from this site's own angle · 2026-12-18

Status: live-verified 2026-12-18 (gh-pages, below).

| Box | What was wrong (evidence) | Root fix | Check | Live proof |
|---|---|---|---|---|
| projects-finalization-record#2 (B), ecosystem law: each host describes each product from its own angle | A cross-host audit of the "More from Zaions" lines (11 hosts, 263 lines) found 171 near-paraphrase pairs: five marketing sites summarised the same roster facts in nearly the same words | `src/data/ecosystem-lines.ts`: six lines (Eat This, Native Update, Tilawah, Trizlink, Capacitor Auth Manager, Waylock) kept this site's audience angle but now lead with a different roster fact | every line compared with every other host's line for the same product (sequence ratio under 0.7, different first four words); 0 pairs left across the 11 hosts | live page matches the build; IndexNow sent |

Owner wording behind it: *"instead of repeating one same text … we write it from scratch in a different angle"* (rules-detail/ecosystem-showcase.md).

## all-in-one-shopify-docs#1 + projects-finalization-record#2 (A/B): feed, slash 404, thin docs home · 2026-12-18 · commits `9a9e1a1`, `9a98b74` · gh-pages `c6ae5cd`
Status: live-verified 2026-12-18. `/`, `/ecosystem/`, `/sitemap.xml` and `/llms.txt` served byte-identical to `build/`; rendered at 1440 and 390 (no overflow, no errors). The ecosystem cards now carry this site's own 23 lines (`src/data/ecosystem-lines.ts`), so no line repeats the Growthify app's. IndexNow 200 (61 URLs).

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract test | Live proof |
|---|---|---|---|---|---|
| FEED-1 | SA-P10 | `/feed.xml` 404 live | `plugins/docs-feed.ts`: RSS 2.0, 50 newest, pubDate = git last update, slashed canonical links; `/feed/` page `src/components/FeedPage` | `plugins/seo-contract.mts` feed checks | live-verified 2026-12-18 |
| FEED-2 | SA-P10 | No alternate link | docs-feed `injectHtmlTags` | checked in build | live-verified 2026-12-18 |
| FEED-3 | SA-P10 | robots names only the sitemap | `static/robots.txt` | n/a | live-verified 2026-12-18 |
| FEED-4 | | | | | live-verified 2026-12-18 |
| 2026-12-04: `/developers/` 404 | SA-P26 | `trailingSlash: false` wrote `developers.html` | `trailingSlash: true` (owner decision 2026-11-27 overrules "301 to slashless"); config links, llms.txt and app links moved to the slashed form | trailingSlash, `<route>/index.html`, slashed canonicals and links, sitemap == canonicals | live-verified 2026-12-18 |
| Publisher entity | SA-P20 | Organization named "Ahsan Mahmood", no `@id` | `src/data/publisher.ts` graph (Person `@id`, Zaions, SoftwareApplication with 4 offers, WebSite) | Person sameAs, Zaions, offers == `docs/admin/billing-plans.md` | live-verified 2026-12-18 |
| Link law | SA-P24 | Markdown link to standardwebhooks.com without nofollow | `plugins/external-links.ts` rehype + `src/data/linkPolicy.ts` | every page: own do-follow, third-party nofollow | live-verified 2026-12-18 |
| (A) Docs home 500+ words | SA-P28 | ~75-line page, 3 cards | `src/pages/index.tsx` + `src/data/homeContent.ts`: intro 196 words, Start here 4, guides 12, FAQ 5 + FAQPage, last updated | home words, FAQ parity, last-updated | live-verified 2026-12-18 |
| (B) Links to product, pricing, install; ecosystem | SA-P22 | None from the body | Home body + footer Product column; `src/theme/Footer` wraps every page with More from Zaions; `/ecosystem/` | home links, More from Zaions on every page | live-verified 2026-12-18 |
| 1. Compare pages | SA-P32 | | Enriched 2026-11-08; unchanged | | |
| 2. 8 other pages | SA-P28 | | Each now linked from the home with a descriptive anchor and listed on `/sitemap/` and `/feed/` | | live-verified 2026-12-18 |

Fail before: the contract on the previous build reported 2,627 problems (`trailingSlash must be true`, pages outside `<route>/index.html`, slashless canonicals and links). Pass after: `seo-contract: build passes`.

### Pending
| Box | Why not done | Who | Next action |
|---|---|---|---|
| 1. Compare pages | Hub data over the 30-day ceiling (checked 2026-11-07) | agent | `/comparison-hub` refresh |
| 2. Per-page uniqueness | Each page's text not reviewed against sister sites in this pass | agent | review the 8 pages |
| Build warning | "Cannot infer the update date … not tracked by git" comes from the new, uncommitted `src/pages/ecosystem.tsx`; it clears once committed | main session | rebuild after the commit and confirm zero warnings |
| Google outcome | Indexing is Google's | owner/desktop agent | Validate fix for the 404, submit feed.xml in GSC/Bing/Yandex, IndexNow after live proof |

### Retest
```
curl -sI https://growthify-docs.aoneahsan.com/feed.xml | head -3                  # 200, xml
curl -sI https://growthify-docs.aoneahsan.com/developers | grep -iE '^(HTTP|location)'   # 301 -> /developers/
curl -s -o /dev/null -w '%{http_code}\n' https://growthify-docs.aoneahsan.com/developers/  # 200
curl -s https://growthify-docs.aoneahsan.com/ | grep -c 'application/rss+xml'
curl -s https://growthify-docs.aoneahsan.com/ | grep -o '"@id":"https://aoneahsan.com/#person"' | head -1
```

### 2026-12-21 · seo-submit · docs

- IndexNow: 61 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-22 · seo-submit · docs

- IndexNow: 60 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: 60 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)
