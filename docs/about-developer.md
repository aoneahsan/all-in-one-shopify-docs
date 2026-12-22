---
id: about-developer
title: About the developer
sidebar_label: About the developer
sidebar_position: 99
description: "Ahsan Mahmood built Growthify so a Shopify store runs on one app, not a dozen. His reason, what shipped on which date, and how the app and these docs are made."
keywords: [ahsan mahmood, aoneahsan, zaions, who built growthify, growthify developer]
slug: /about-developer
---

# Built by Ahsan Mahmood

Ahsan Mahmood (aoneahsan) is the founder and developer of [Zaions](https://zaions.com), and he builds and writes Growthify, these docs included. He started it because a Shopify store owner ends up paying one app to show a popup, another for reviews, a third for a wishlist and a fourth to bundle products, each with its own bill, its own script on the storefront and its own settings page. Growthify puts those jobs into one app.

[Visit Ahsan's portfolio](https://aoneahsan.com) · [Zaions, the team behind it](https://zaions.com)

## Why one app {#why-one-app}

He set out what Growthify is for on 7 November 2026. It is the Shopify side of [Empora](https://empora.aoneahsan.com), his plugin that does the same for WooCommerce stores: not ten, twenty or fifty apps priced one by one, but a single app that takes care of discounts, coupons, email confirmations and the rest. He also asked that everything it already offers be gone through and made better.

### Where that stands {#where-that-stands}

Checked against the code on 7 November 2026, with nothing in these rows changed since:

| He wants | Today | State |
| --- | --- | --- |
| One app instead of many | Sixteen modules, from popups and reviews to the cart drawer, cookie consent and reports | Partly there |
| Discounts and coupons | Buy-one-get-one, quantity breaks and conditional discounts; coupons as fixed or one-time codes. No screen to manage discount codes on their own | Partly there |
| Email confirmations | Review requests, abandoned-cart reminders, back-in-stock alerts and campaign emails. Order and shipping confirmations are still Shopify's own | Not yet |
| Installing it from Shopify | The Shopify App Store listing isn't published, so there is no install button; the [waitlist](https://growthify.aoneahsan.com/) is how a store hears the day it is | Not yet |

## What shipped, and when {#what-shipped}

Each date comes from the project's own history, oldest first.

- **25 August 2026**: the codebase Growthify runs on today begins: the Shopify app, the theme app extension and the website in one repository.
- **28 August 2026**: the Shopify app is connected to its own database.
- **1 September 2026**: Supabase becomes the only backend. The website's sign-in, data and analytics move off Firebase.
- **20 October 2026**: Growthify AI goes live, with a monthly allowance on every plan, the Free plan included.
- **5 November 2026**: the website moves to Cloudflare Pages.
- **7 November 2026**: the [comparison pages](/compare/) go up: Growthify against 14 other Shopify apps, every price sourced and dated.
- **13 November 2026**: agencies can [license Growthify](/white-label/) under their own name, or buy its source outright.
- **21 November 2026**: the open platform goes live: API keys, an MCP server for Claude, ChatGPT and Cursor, signed webhooks and a second sign-in step.
- **18 December 2026**: the home page is served as full HTML, with the questions store owners ask answered on it.

Still ahead: the Shopify App Store listing. Until it is published, the waitlist is the way in.

## How it is made {#how-it-is-made}

- **A theme app extension.** Its blocks are added in the theme editor and live outside your theme code, so uninstalling takes them away cleanly. [Storefront blocks](/storefront/theme-blocks/) lists them.
- **Two scripts, 5 KB.** That is all your storefront loads from Growthify. A module's own code arrives only after you switch that module on.
- **Billed by Shopify.** Plans are Shopify app subscriptions, so the charge sits on your Shopify invoice and Growthify never handles a card.
- **One database, rules inside it.** Store data lives in Supabase, and who may read a row is decided by the database's own access rules, not by the screen asking.
- **Deletion that is counted.** When Shopify sends the shop-redaction request, Growthify clears 254 shop-scoped tables, then counts them again to be sure.
- **Open to your tools.** The same store data your team sees can be read through the [API](/developers/) or an AI assistant, with keys you make and can revoke.

## More from Ahsan and Zaions {#more}

Growthify is one of the products Ahsan builds at Zaions. The rest, and where he publishes his work:

- [Every product from Zaions](/ecosystem/)
- [His projects on aoneahsan.com](https://aoneahsan.com/projects), including [the Growthify project page](https://aoneahsan.com/projects/com.aoneahsan.growthify)
- [zaions.com](https://zaions.com)
- [GitHub](https://github.com/aoneahsan) · [LinkedIn](https://www.linkedin.com/in/aoneahsan) · [npm](https://www.npmjs.com/~aoneahsan)

## Getting in touch {#contact}

Questions about Growthify, a store you want it on, or something that isn't working: the [contact page](https://growthify.aoneahsan.com/contact) reaches the team, and the [questions page](https://growthify.aoneahsan.com/faq) may already have the answer. For a mistake in these docs, open an issue on the [docs repository](https://github.com/aoneahsan/all-in-one-shopify-docs).
