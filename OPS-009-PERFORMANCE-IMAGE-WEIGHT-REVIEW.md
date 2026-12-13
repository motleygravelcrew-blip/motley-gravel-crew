# OPS-009 — Performance and image-weight review

**Review date:** 13 December 2026  
**Repository:** `motleygravelcrew-blip/motley-gravel-crew`  
**Production branch:** `main`

## Audit findings

The repository-level review found that the Our Story page stored 27 photographic JPEGs as base64-encoded text files and fetched them through a custom JavaScript loader. Base64 text increased the combined transfer size of those image assets by 2,526,926 bytes compared with the exact JPEG binary payloads.

The earlier site audit also identified two larger shared assets:
- `assets/mgc-logo-transparent.png`: 787,686 bytes (1254 × 1254 PNG).
- `assets/mgc-hero-banner.jpg`: 346,162 bytes (1536 × 640 JPEG).

These remain unchanged to preserve the approved brand artwork and hero image. No unreviewed lossy recompression or artwork alteration was applied.

## Change implemented

Pull request #29 replaces the 27 base64-text photo files with byte-identical JPEG files and updates `our-story.html` to:
- load each JPEG through a normal image URL;
- retain native `loading="lazy"`;
- use `decoding="async"`;
- declare intrinsic image width and height; and
- remove the custom fetch/base64/IntersectionObserver loader.

No photo pixels were recompressed or altered. Captions, alt text, image order and presentation styling were retained.

## Measured source-asset result

| Measure | Before | After |
|---|---:|---:|
| 27 story image assets | 10,107,596 bytes | 7,580,670 bytes |
| Reduction | — | 2,526,926 bytes (25.0%) |

The reduction is exact for these source assets and is not a Lighthouse score or a measured page-load improvement.

## Source verification

- Confirmed all 27 JPEG references exist in the merged repository tree.
- Confirmed all 27 former `.jpeg.b64` assets have been removed.
- Confirmed no `data-b64-src` references or custom base64 loader remain in `our-story.html`.
- Confirmed intrinsic width/height attributes are present for all 27 images.
- The JPEG blobs were created from the original base64 image bytes; the original photo content is unchanged.
- PR #29 was merged to `main` as commit `69aed76000af66624396dec4bae89a26209ecbc7`.

## Outstanding verification

1. Confirm Cloudflare Pages production deployment for commit `69aed76000af66624396dec4bae89a26209ecbc7`.
2. Run Google PageSpeed Insights/Lighthouse against the live homepage and `/our-story.html`, mobile and desktop, after deployment. Record Performance, LCP, CLS, TBT and any high-value image opportunities.
3. Recheck the Our Story page visually in desktop and mobile browsers, including lazy-loaded images and captions.

The available audit runtime could not reach the live website or the PageSpeed Insights service, so no current production performance score or Core Web Vitals result is claimed. OPS-009 should remain open until the live deployment and browser/performance checks above are evidenced.
