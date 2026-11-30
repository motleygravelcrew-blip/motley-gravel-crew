# MGC Website Baseline Audit — 30 November 2026

## Baseline reference

- Repository: `motleygravelcrew-blip/motley-gravel-crew`
- Default branch at audit: `main`
- Baseline commit: `07adea7b1a394c9b12833c3f4b977c6dadb4d3f8`
- Baseline branch: `baseline/2026-11-30` (points directly to the exact baseline commit)
- Latest commit message: Feature Glacier Climb 2022 as first Our Story photograph
- Tracked tree: 80 entries, including 15 HTML pages and the site assets/scripts/workflows
- The Glacier Climb asset `assets/our-story/IMG_1170.jpeg.b64` is present in the baseline.

## Audit scope and method

Reviewed the repository tree, root HTML pages, shared stylesheet, site configuration, sitemap, README, image asset inventory, editorial automation scripts, and all three GitHub Actions workflow definitions. Checked local href/src references across all 15 HTML pages against the tracked repository tree.

This is a source/repository audit. The live website could not be independently fetched in the audit environment, and a public search result was stale. Browser rendering, mobile layout, live HTTP status, Cloudflare Pages deployment state, third-party form processing, and external embeds therefore remain unverified.

## Verified positives

1. All 15 HTML pages are present: homepage, About, Our Story, Cycling Intelligence index/archive, events, links, routes, news, Jarrahdale route page, and five dated editions.
2. The homepage links to the Our Story page and the Cycling Intelligence hub.
3. The Glacier Climb image file is committed under the Our Story assets directory.
4. Every local relative HTML/CSS/JS/XML/TXT/image reference checked across the 15 HTML pages resolved to a tracked repository path. No broken local references were found.
5. The nine principal pages sampled (home, Our Story, news, About, editions, events, links, routes, Jarrahdale route page) contain canonical URLs and meta descriptions.
6. The homepage contains the latest 30 November Cycling Intelligence edition and the Monday/Thursday 6:00 am AWST publication statement.
7. The newsletter form action points to Simple Newsletter and uses the custom-domain RSS feed and return URL. Actual sign-up/confirmation/unsubscribe remains untested.

## Findings / outstanding risks

### High priority — publishing automation
- The latest two pushes to main (run numbers 217 and 218, on 30 November) for `.github/workflows/cycling-intelligence-publication.yml` both report `conclusion=failure`.
- The available run records did not expose job details or logs, so the precise failure cause is not established. Do not treat the pipeline as healthy until a successful run is observed and the generated outputs are checked.
- The publication workflow regenerates the homepage, archive, editions index, RSS feed, sitemap, and editorial-image directory. Failure therefore affects the automated publication/index-maintenance path, even though the source HTML commits themselves are present.

### Medium priority — site consistency and maintenance
- `sitemap.xml` previously omitted the existing `news.html` page. This has now been corrected on `main`; the sitemap generator's core-page list was also updated to retain both `news.html` and `our-story.html` after future rebuilds.
- `config.json` previously used a Strava app-link while site navigation uses the canonical club URL. This has now been standardised to `https://www.strava.com/clubs/1103000`.
- `README.txt` was stale and has now been rewritten to document all current page types, key assets, publishing automation, deployment, social destinations and recovery procedures.
- `our-story.html` contains repeated inline CSS declarations for `.story-feature` and `.story-photo`. The last declarations win; consolidate during a future maintenance pass to reduce layout ambiguity.
- No GitHub Release was present at audit time. The recovery point is a branch reference, not a published Release or annotated tag.

### Live verification still required
- Confirm the custom domain serves the expected homepage and Our Story page over HTTPS.
- Check that the latest commit is deployed by Cloudflare Pages and that no build/deployment error is present.
- Test the site in desktop and mobile browsers, including navigation, images, calendar links, Strava links/embeds, and newsletter subscription flow.
- Confirm the next scheduled Monday/Thursday Cycling Intelligence publication runs successfully at 6:00 am AWST.

## Maintenance updates applied on main — 30 November 2026

- Added `news.html` to `sitemap.xml`.
- Updated `scripts/build_publication_index.py` so future generated sitemaps retain both `news.html` and `our-story.html`.
- Rewrote `README.txt` to reflect the current site structure and actual operating model.
- Standardised `config.json` to the canonical MGC Strava club URL.

These are maintenance-only updates; the baseline branch remains unchanged.

## Recovery procedure

The exact source baseline is preserved at branch `baseline/2026-11-30`, pointing to commit `07adea7b1a394c9b12833c3f4b977c6dadb4d3f8`.

To restore the source:
1. In GitHub, open the repository and select branch `baseline/2026-11-30`.
2. Create a recovery branch from that reference, or reset the deployment source to that commit using the repository's normal reviewed recovery procedure.
3. Verify the Cloudflare Pages build and live domain after restoration.

Do not delete or move the baseline branch. It is intended to remain a stable recovery reference. The separate `audit/2026-11-30` branch contains this audit report and does not change `main` or the baseline branch.

## Audit conclusion

The current repository source is coherently saved and provides a usable recovery baseline. Local relative references passed the repository-level check. The publisher confirms that scheduled emails and automatic website updates are working; two GitHub run records nevertheless show failure and should be diagnosed individually. The sitemap, README, Strava configuration and sitemap generator have now been updated on main. Live deployment/browser behaviour was not independently verified in this audit. Treat the baseline as a preserved source restore point, not as proof that every external integration has been browser-tested.
