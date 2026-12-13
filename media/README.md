# media/ : photos, GIFs and clips (originals)

Drop originals here, one folder per album. The build makes web-sized copies automatically
(`scripts/optimize-media.mjs`, also run by Start.cmd / `npm run dev` / `npm run build`):

- Photos (JPG, PNG, WebP, HEIC*) → max 1600 px JPG + 480 px thumbnail
- GIFs → small looping MP4 video + still poster (much lighter than the GIF)

Then set captions and where each one appears in **`src/data/media.ts`**:

| Where | How |
|---|---|
| Personal page photo collection | automatic: every file, grouped by folder |
| Overview: tiles beside the headshot | add its id to `heroIds` (first 6 shown) |
| Business: under a job | add its id to that role's `media: [...]` in `src/data/business.ts` |
| Philanthropy: under a cause | add its id to that cause's `media: [...]` in `src/data/philanthropy.ts` |

An item's id is `<folder>/<file name>` in lower case with dashes, without the extension:
`media/tiltfive/Sport Total.gif` → `tiltfive/sport-total`.

Names starting with `_` are ignored, but **this folder is public on GitHub**, so keep anything private
(spreadsheets with names, documents) out of the repo entirely.

\* HEIC needs ffmpeg installed, or convert first with `tools/heic2png.bat`.
