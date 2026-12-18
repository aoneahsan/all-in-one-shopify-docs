# Search console fix log: growthify-docs.aoneahsan.com

Newest entry first. Format: `aoneahsan-cccs-search-issue-remediation` (references/templates.md). This folder is
excluded from the published site (`docusaurus.config.ts` docs `exclude`).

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
