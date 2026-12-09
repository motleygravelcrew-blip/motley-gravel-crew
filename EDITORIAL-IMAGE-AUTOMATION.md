# MGC Automatic Editorial Image Discovery

## What the workflow does
Whenever a dated MGC Cycling Intelligence edition is published to the main branch, the publication workflow runs `scripts/discover_editorial_images.py`. It searches Wikimedia Commons for story-specific photographs, verifies reuse metadata, downloads approved files into `assets/editorial/`, embeds them in the article and updates the homepage lead feature when a suitable lead image is approved.

## Automated acceptance rules
- Individual Commons file must expose a licence URL and licence name.
- Only CC0 / public-domain, CC BY and CC BY-SA licences are accepted.
- Non-commercial, no-derivatives, unknown and missing licence metadata are rejected.
- Creator/credit, image description, source page and image URL must be present.
- Image must be at least 700 × 350 pixels, use JPEG/PNG/WebP, remain under 12 MB and pass file-signature validation.
- A minimum keyword match between the story heading and image title/description is required.
- A maximum of four images are added per edition, with no repeated Commons file.
- Images are stored in the repository; the site does not hotlink the Commons image file.
- If no image passes all checks, the story remains text-only. The publication continues without an image; no licence or relevance rule is relaxed.

## Attribution and storage
Approved images are downloaded into `assets/editorial/` and embedded into the story. Captions link to the original Commons file and the licence, and identify the creator. The homepage lead feature uses the first approved image and its attribution.

## Safeguards and limitations
This is conservative automated screening, not a legal guarantee. Commons metadata can be incomplete or incorrect, and keyword matching cannot establish that a photograph depicts the exact event or person. The system therefore uses only explicit, permissive licence metadata and a story-specific match threshold. It will never use images from linked news articles merely because they are linked. For high-risk subjects, identifiable individuals, commercial product imagery or event-specific claims, no suitable image means no image.

## Trigger and verification
The normal publication workflow runs image discovery automatically after a dated edition reaches `main`, before generated indexes are committed. The standalone workflow can also be run manually. A successful workflow run, committed assets and actual image placements must be confirmed before treating the images as live on the website.
