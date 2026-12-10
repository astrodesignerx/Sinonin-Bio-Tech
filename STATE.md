# Sinonin Biotech website: project state

Last updated 2026-12-10. This file records the present state, not the history.

## Goal and hard constraints

Rebuild and run [www.sinoninbio.tech](https://www.sinoninbio.tech), replacing the
old WordPress/Elementor site. Live on Vercel, content in Sanity.

Constraints that shape everything else:

- **Sanity is the single source of truth for content.** Anything that writes to
  Sanity must never overwrite hand-authored work.
- **The client must always have a way to publish.** The legacy WordPress is kept
  alive as his fallback publisher, so it cannot simply be switched off.
- **The site is English only.** German was removed; old `/de/*` and `/en/*` links
  must keep resolving.
- **No secrets in this file.** It is written to be pasted and shared.

## Current status

Site is live and deployed from `main` on every push. The WordPress fallback sync
failed from 2026-11-03 (origin certificate renewed without the main domain);
fixed and pushed on 2026-11-04 (`21eefc4`) by presenting Bluehost's temporary
hostname.

Stack: Next.js 16 (App Router) with React 19, Tailwind CSS v4, next-intl, pnpm.
Deployed on Vercel in the `fra1` region. `next.config.ts` pins
`turbopack.root` because a stray `pnpm-workspace.yaml` in the dev machine's
home folder otherwise becomes the build root. Dev server runs on port 3011.

## Decisions and what they superseded

- **Content moved from MDX files to Sanity** (schemas in `studio/schemaTypes/`:
  `post`, `report`, `legal-doc`, `site-settings`, `block-content`). This
  superseded the `src/content/**/*.mdx` blog and legal pages. The MDX files are
  no longer the site's content.
- **The site became English only**, superseding the earlier bilingual English
  plus German setup. `src/i18n/routing.ts` now declares one locale with
  `localePrefix: "as-needed"`, so no page carries a prefix: posts live at
  `/blog/x`, not `/en/blog/x`. `next.config.ts` redirects both old prefixes
  explicitly, `/en/:path*` and `/de` plus `/de/:path*`, back to the clean path.
- **The WordPress sync now reaches the server by origin IP first** (2026-09-16),
  superseding the previous order, which tried `wp.sinoninbio.tech` first and fell
  back to the IP. The host put a CDN bot challenge in front of that subdomain
  which answers Node's `fetch` with a 403 regardless of headers or cookies, while
  the origin IP answers the same request with a 200. Both routes now get four
  attempts with a widening gap before failing, because both drop connections
  intermittently. A single refused connection used to crash the whole run.
- **Tables in post bodies are edited with the `@sanity/table` plugin**
  (2026-11-07), superseding the hand-built `table` object in
  `studio/schemaTypes/block-content.ts`, whose editor was nested arrays of
  strings. The plugin is registered as `table({ rowType: "row" })` in
  `studio/sanity.config.ts` so the stored shape is unchanged: the live tables,
  `src/components/PortableTable.tsx` (registered in
  `src/components/blog/portable-text.tsx`, styled by `src/styles/sbt-table.css`)
  and `scripts/lib/markdown-to-portable-text.mjs` all still use
  `{ rows: [{ _type: "row", cells: [string] }] }`. Cells stay plain text, and
  the site renders the first row as the header (or tinted quadrants when the
  top-left cell is empty). Live in the Studio since the 2026-11-07 deploy.
- **Sanity Studio is on 6.22.0 with React 19.3.1** (2026-11-09), superseding
  6.9.2 and React 19.2.8. Sanity reported that 6.9.2 to 6.14.0 can lose
  rich-text edits when you leave a document, fixed in 6.14.1. Went to the latest
  because `@portabletext/editor` 8.2.12 needs React 19.3. The website package is
  unchanged. Committed as `57350d0` and deployed with `pnpm studio:deploy` on
  2026-11-09, so the Studio at https://sinonin-biotech.sanity.studio/ is live on it.
- **`bookingUrl` points at HubSpot Meetings**, superseding the `mailto:`
  placeholder.

## Live specs the work depends on

**Sanity.** Project `8kpnyqu2`, dataset `production`, API version `2026-05-04`.
Values are hardcoded in `studio/env.ts` on purpose: neither is a secret, both
ship in the deployed Studio bundle, and hardcoding keeps `sanity deploy` working
from a fresh checkout.

**Environment variables** (values in `.env.local` locally, in Vercel and in
GitHub Actions secrets for deployed and scheduled use):

| Variable | Used by |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | site build, sync script |
| `NEXT_PUBLIC_SANITY_DATASET` | site build, sync script |
| `SANITY_API_WRITE_TOKEN` | sync script (Editor token: `local-dev` in `.env.local`, `wp-fallback-sync` in GitHub) |
| `SANITY_REVALIDATE_SECRET` | `src/app/api/revalidate` webhook |

**WordPress fallback sync.** `scripts/wp-sync.mjs`, run by
`.github/workflows/wp-sync.yml` on cron `13,43 * * * *` (twice an hour).

- Cutover date `2026-08-18`. Posts published before it are ignored, because they
  were migrated by hand under new slugs.
- The sync recognises its own documents by a hidden `wpId` field and skips any
  post it did not create, so hand-authored Sanity content always wins.
- Routing: origin IP `67.222.38.76`, presenting SNI and Host
  `tde.qtb.mybluehost.me`, is the primary route. This superseded presenting
  `sinoninbio.tech` (2026-11-04): the main domain points at Vercel, so the
  server's auto-renewed certificate dropped it and the TLS name check failed. `https://wp.sinoninbio.tech` is the last resort, kept
  only because DNS is the one way to find the server again if the account moves.
- Images (2026-11-04, superseding "first image only"): the first image with a
  real URL becomes the cover; every later image becomes a body figure with its
  figcaption as caption. Images whose src is not a URL (unfilled placeholders)
  are dropped. Both that and a post with no cover raise a `::warning::`
  annotation on the GitHub run instead of passing silently.
- Tables (2026-11-07, superseding "tables silently dropped"): an HTML table
  becomes the body schema's `table` block, first row as the header, cells as
  plain text. A table that cannot be read (empty, or nested inside another)
  raises a `::warning::` instead of vanishing. Converter:
  `scripts/lib/wp-essay-html.mjs`.
- Dry run, writes nothing: `node scripts/wp-sync.mjs --dry`
- Workflow actions are on the current majors: `actions/checkout@v7`,
  `actions/setup-node@v7` and `pnpm/action-setup@v6`. Anything on v4 runs on the
  deprecated Node 20 and emits a warning; v5 and above run on Node 24.

**Forms.** Post to a FormSubmit AJAX endpoint that delivers to
`contact@sinoninbio.tech`. The token in `src/lib/config.ts` is FormSubmit's
hashed alias for that address. Changing the destination address means activating
the new address with FormSubmit and replacing the token; editing the address
alone redirects nothing. The SinoTam founding-partner form (`/sinotam`) posts
to `SINOTAM_FORMS_ENDPOINT`, which for now is the same contact@ alias; its
requests arrive with the subject "SinoTam founding partner request".

## Open questions

- **Pending:** `SinoTam@SinoninBio.tech` exists and the FormSubmit activation
  email has been triggered; awaiting the owner's "Activate Form" click and
  issued hashed alias to switch `SINOTAM_FORMS_ENDPOINT` in `src/lib/config.ts`
  (FormSubmit's `/ajax/` route returns HTTP 500 before activation, so requests
  stay routed to `contact@` until confirmed). The page shows no `SinoTam@`
  address.

- **Client action:** the post `why-is-africa-still-importing-the-protein-it-could-make`
  has two unfilled image placeholders on WordPress (`SWOT_IMAGE_URL`,
  `PESTEL_IMAGE_URL`) and no featured image, so it has no cover. Fixing them in
  WordPress is enough; the sync picks the change up.

- **Blocking nothing today, but the clearest single point of failure:** the
  origin IP `67.222.38.76` is hardcoded in `scripts/wp-sync.mjs`. It works now.
  If Bluehost moves the account, the script falls back to the subdomain route,
  which currently always returns 403, so the sync would go down again. Worth
  deciding whether to resolve the IP at runtime or to accept the risk.
- Four untracked items sit in `Content/` (three invoice PDFs and
  `sanity-draft-backups/`). Decide whether they belong in the repo, in
  `.gitignore`, or outside the project.
- If Bluehost is ever cancelled, the fallback dies with it. Disable the workflow
  at that point rather than letting it fail on schedule forever.

## Sources

- `README.md` for conventions, design tokens and component rules.
- `DEPLOY.md` for Vercel setup, DNS records, the environment variable table and
  post-deploy verification, and for the fuller description of the WordPress
  fallback.
- `studio/env.ts` for the Sanity connection values.
- `src/lib/config.ts` for site config, forms and the booking link.
- Repository: `astrodesignerx/Sinonin-Bio-Tech`, default branch `main`.
