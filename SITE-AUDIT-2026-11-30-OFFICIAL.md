# MGC Website Audit — Official Recovery Baseline
**Audit date:** 30 November 2026  
**Audited source:** `main` at `e3f5d1885abea0146acb1c757e357846ecb03562`  
**Official recovery branch:** `baseline/2026-11-30-official`  
**Production domain:** https://motleygravelcrew.com/

## Executive assessment
The repository contains a coherent multi-page MGC website with a shared responsive stylesheet, shared navigation behaviour, editorial pages, dated Cycling Intelligence editions, route and events content, brand assets, sitemap and RSS feed. The official recovery baseline preserves the complete source state at the time of this audit.

**Source integrity checks passed:** 15 root HTML pages were inspected; all local `href`, `src` and `data-b64-src` references resolved against the tracked root files and inspected asset directories. No missing local references were found. The sitemap contains the expected primary pages and dated editions, including `news.html` and `our-story.html`. The publication-index builder's core page list also includes both pages.

This is a source/repository audit. The production website could not be independently opened through the available browser check during this audit. A GitHub commit or branch is not proof that Cloudflare Pages has completed a deployment.

## Recovery point
- Branch: `baseline/2026-11-30-official`
- Commit: `e3f5d1885abea0146acb1c757e357846ecb03562`
- Commit message: `Rework MGC News sections to match site editorial design`
- The branch points directly to the exact audited `main` commit.
- Treat this branch as a protected, read-only recovery reference. Do not continue development on it or move it forward.
- For recovery, create a new branch from this commit or redeploy this commit through the approved hosting rollback process. Verify Cloudflare Pages build/deployment status before describing a rollback as live.

## Site structure inspected
- `index.html` — homepage, latest intelligence feature, newsletter and Strava club
- `editions.html` and `archive.html` — publication indexes
- `news.html` — crew news, rides, jersey development and enquiries
- `events.html` — cycling events calendar
- `links.html` — cycling links and directory
- `routes.html` and `mgc-jarrahdale-loop.html` — route library and featured route
- `about.html` and `our-story.html` — MGC information and history
- Five dated edition pages were present at this baseline: 21, 22, 26, 28 and 30 November 2026.
- Shared files include `styles.css`, `script.js`, `config.json`, `sitemap.xml`, `feed.xml`, publication scripts and three GitHub Actions workflows.
- Our Story photo assets, including `assets/our-story/IMG_1170.jpeg.b64`, are present in the repository.

## Checks completed
| Area | Result | Notes |
|---|---|---|
| Root HTML pages | Pass | 15 HTML pages found and checked |
| Local page and asset references | Pass | No unresolved local `href`, `src` or `data-b64-src` references found |
| Sitemap coverage | Pass | Primary site pages and dated editions are listed; News and Our Story are included |
| Sitemap generator | Pass | Core page list in `scripts/build_publication_index.py` includes `news.html` and `our-story.html` |
| Brand/config destinations | Pass | `config.json` contains the canonical MGC Facebook and Strava club URLs |
| Responsive shared styles | Present | Shared mobile breakpoints and page-specific editorial rules are present; visual browser QA remains outstanding |
| Our Story image source files | Present | Photo assets are tracked; page uses the `data-b64-src` image-loading pattern |
| Publication source and feed files | Present | Dated HTML/Markdown editions, RSS feed and builder scripts are tracked |
| Live hosting | Not independently verified | Browser access to the production domain was unavailable during this audit |
| Newsletter provider flow | Not tested | Subscription, confirmation and unsubscribe require a live provider test |

## Operational notes and follow-up risks

### 1. Cycling Intelligence automation — user-confirmed operation; repository trigger discrepancy
The MGC publisher has personally confirmed receiving publication emails and seeing automatic website updates. That user-observed evidence is accepted; this audit does not classify the overall automation as broken.

There is, however, a discrepancy inside the repository that should be reconciled during a dedicated automation maintenance pass:
- `AUTONOMOUS-EDITORIAL-ENGINE.md` describes a Monday/Thursday 06:00 AWST scheduled research-and-publication engine, with cron `0 22 * * 0,3` UTC.
- The workflow file currently tracked at `.github/workflows/cycling-intelligence-publication.yml` contains `push` and `workflow_dispatch` triggers, but no `schedule` trigger. Its job regenerates indexes after a dated HTML page is pushed; it does not invoke `scripts/generate_cycling_intelligence.py`.
- The other two workflows are explicitly manual maintenance/report-only workflows.

This may mean the schedule/research/email activity is provided by an external automation not represented in this repository, or the repository documentation/workflow has drifted. Do not alter a working external process based only on this finding. Confirm the actual source of the scheduled emails and automated edition creation before consolidating or changing the architecture.

### 2. CSS accumulation and visual QA
`styles.css` contains successive layers of shared and page-specific overrides. This is functional as authored but increases the risk of specificity conflicts and unexpected regressions. The recent MGC News corrections are included in this baseline. Future design work should consolidate CSS deliberately, page by page, and verify desktop, iPad/tablet and mobile rendering before deployment. Avoid broad global overrides for one page.

### 3. Live deployment and third-party integrations
The source audit cannot prove the current Cloudflare Pages production deployment matches this commit. The production domain was not independently accessible through the available browser check. Newsletter provider behaviour and the embedded Strava widget were not end-to-end tested as part of this source audit.

## Recommended next steps
1. Keep `baseline/2026-11-30-official` unchanged as the official recovery point.
2. Verify Cloudflare Pages deployment status and perform a visual check of homepage, News, Cycling Intelligence, Events, Links and Our Story on desktop, iPad and mobile.
3. In a separate maintenance task, map the real Monday/Thursday automation path (including email delivery) to its source of truth, then align repository workflow and documentation without interrupting the confirmed working process.
4. Consolidate stylesheet overrides only as a controlled design-system task with regression checks.
5. Test newsletter signup, confirmation and unsubscribe using a controlled address when convenient.

## Audit limitations
This report verifies repository source and local references at the stated commit. It does not claim a live HTTP status check, Cloudflare deployment verification, visual browser rendering, email inbox inspection, newsletter provider transaction, or independent confirmation of external automation internals.
