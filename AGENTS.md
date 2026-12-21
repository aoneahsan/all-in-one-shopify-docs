# Growthify Docs — project guidance (CLAUDE.md = AGENTS.md, byte-identical)

**Last Updated:** 2026-12-21

<!-- fleet:node-26-13-1 v1 --> Node 26.13.1 LTS (.nvmrc), packages latest — 2026-11-16

Public documentation site for **Growthify** (the `all-in-one-shopify` Shopify app). Docusaurus 3 + React 19 + TypeScript. Deployed to **GitHub Pages only**.

## What this repo is
- A **PUBLIC** docs site. The app/code repo (`all-in-one-shopify`) is separate and **private**.
- Documents the REAL product read from the app code. Counts verified 2026-09-12 against the app repo's `what-this-project-consists-of.md`: 274 Remix route files (51 `admin.features.*` screens, 55 `api.storefront.*` routes), 16 entitlement modules, 15 numbered module specs, 72 theme blocks, 4 billing tiers, GDPR + lifecycle webhooks, a read-only Merchant API v1. `docs/developers/` documents the open platform (API, MCP, webhooks, calendar feeds, two-step sign-in), read from the server's `open-platform.config.ts`. Written 2026-11-21 before go-live: re-check its addresses, limits and payloads against the live functions once deployed.
- 🔴 **The 16 entitlement module ids and the 15 numbered module specs are DIFFERENT SETS.** Never equate the two counts or present one list as the other.

## Hard rules
- **PUBLIC repo → ZERO secrets.** Never commit `.env`, credentials, service accounts, or keystores. No internal hostnames, vault names, or local filesystem paths either. If a secret is ever needed, it is wrong — stop.
- **Honest framing.** Document only what the app actually does; state limits plainly. No fabricated stats/claims, no invented store URLs, no testimonials or customer counts. Never write "free only" or "there is no paid tier" — Growthify ships Free/Pro/Growth/Scale.
- **Yarn only** (local). `nvm` for Node, `npm` for globals, `yarn` for this repo. Only `yarn.lock`.
- **No dev servers auto-started.** Verify with `yarn build` + `yarn typecheck` (one-shot), then `yarn serve` if a real page check is needed.
- **No new automated tests** unless asked.

## Commands
```bash
yarn install
yarn build       # static build into ./build, then seo/finish.mjs and the seo contract (the verify gate AND the link checker)
yarn typecheck   # tsc --noEmit
yarn serve       # serve the built output
```

`onBrokenLinks: 'throw'` means a dead internal link fails the build.

## Brand
- Indigo → violet, matching the Growthify app icon (`--ifm-color-primary: #6366f1`).
- Logo/favicon/social card in `static/img/` derived from the app's icon SVG master.

## Content floor (keep intact)
- Every page carries front matter with a distinct `title` (at most 43 chars, so the served `<title>` with ` | Growthify Docs` stays within 60; the short sidebar name lives in `sidebar_label`) and `description` (140–160 chars), plus `keywords`. A page without them is unsearchable.
- Per-page structure: definition-first opening sentence → who it is for → how it works → limits ("what it does not do") → FAQ (5–8 question headings) → related pages.
- **≥1000 unique words per page, no shared boilerplate between pages.**
- `FAQPage` JSON-LD on every page carrying an FAQ is written by the last build step, `seo/finish.mjs`, from the visible `## FAQ` questions and answers, so the two can never differ. Never hand-write a page's FAQPage in an MDX `<head>` block (they drifted from the visible questions, 2026-12-21). Verify it in `build/<route>/index.html`.
- `static/robots.txt` — AI-bot allowlist (GPTBot/ClaudeBot/PerplexityBot/Google-Extended/Bingbot/CCBot/Applebot…) + `Sitemap:`.
- Docusaurus emits `sitemap.xml` on build. `static/llms.txt` per llmstxt.org. Site-wide JSON-LD (WebSite + Organization + SoftwareApplication) in `docusaurus.config.ts` headTags.
- Content-enrichment tracker: `docs/tracking/all-in-one-shopify-docs-content-tracker.json` (resumable, one category per batch).

## Deployment — GitHub Pages ONLY
- Deploy by hand (no GitHub Actions, house rule): `yarn build`, check it in the automation browser, then publish `build/` to the `gh-pages` branch through a worktree in the workspace `temp/` (Pages source: `gh-pages`, `/`); `static/CNAME` = `growthify-docs.aoneahsan.com`.
- 🔴 **No Firebase for this site** — no `firebase.json`, no `.firebaserc`, no `firebase:deploy`. A docs site is not a Firebase app.
- DNS and the Pages custom-domain setting are owner-only; both completed 2026-09-12 (`docs/MANUAL-TASKS.md`).

## Sync rule
Every rule here is mirrored in `AGENTS.md`, byte-identical. Update both together and prove it with `cmp CLAUDE.md AGENTS.md`.

Last updated: 2026-10-14

## Context budget

| Context budget | Value |
|---|---|
| Last optimized | 2026-10-14 |
| Next routine optimization eligible | 2026-11-13 |
| Guide bytes | 4190 B |
| Covered subtree | This docs repository root only |
| Method | Removed stale Claude model routing; kept Pages-only and public-repo constraints. |
| Fleet record | `/home/ahsan/Documents/01-code/docs/tracking/project-context-budget-tracker.json` |

## Stop-work Git gate

<!-- RULE:stop-work-git-gate v2026-10-20 -->

Before stopping, commit every legitimate change and work-progress checkpoint in this repository and each independent nested repository, fetch and merge the designated upstream, push the documented working branch, then verify an empty worktree and `0 0` ahead/behind. Never stash, discard, reset, rebase, or force-push. If synchronization is blocked, report the exact repository, branch, blocker, and next action instead of calling the work complete. The full workflow remains authoritative in `~/.claude/rules/git-workflow.md`.

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
