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
- `sitemap.xml` includes `our-story.html` but omits the existing `news.html` page. Confirm whether that omission is intentional; otherwise add it to sitemap generation.
- `config.json` uses a Strava app-link while the site pages use the canonical club URL `https://www.strava.com/clubs/1103000`. Standardise if the config is consumed by shared components.
- `README.txt` is stale: it lists only the 21/22 November dated editions and describes the rebuild as prepared on a separate review branch, despite the current main branch containing later updates.
- `our-story.html` contains repeated inline CSS declarations for `.story-feature` and `.story-photo`. The last declarations win; consolidate during a future maintenance pass to reduce layout ambiguity.
- No GitHub Release was present at audit time. The recovery point is a branch reference, not a published Release or annotated tag.

### Live verification still required
- Confirm the custom domain serves the expected homepage and Our Story page over HTTPS.
- Check that the latest commit is deployed by Cloudflare Pages and that no build/deployment error is present.
- Test the site in desktop and mobile browsers, including navigation, images, calendar links, Strava links/embeds, and newsletter subscription flow.
- Confirm the next scheduled Monday/Thursday Cycling Intelligence publication runs successfully at 6:00 am AWST.

## Recovery procedure

The exact source baseline is preserved at branch `baseline/2026-11-30`, pointing to commit `07adea7b1a394c9b12833c3f4b977c6dadb4d3f8`.

To restore the source:
1. In GitHub, open the repository and select branch `baseline/2026-11-30`.
2. Create a recovery branch from that reference, or reset the deployment source to that commit using the repository's normal reviewed recovery procedure.
3. Verify the Cloudflare Pages build and live domain after restoration.

Do not delete or move the baseline branch. It is intended to remain a stable recovery reference. The separate `audit/2026-11-30` branch contains this audit report and does not change `main` or the baseline branch.

## Audit conclusion

The current repository source is coherently saved and provides a usable recovery baseline. Local relative references passed the repository-level check. However, the publication workflow is currently failing, and live deployment/browser behaviour has not been independently verified. Treat the baseline as a preserved source restore point, not as proof that every live integration or automated publication function is operational.
