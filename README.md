# timboyuen.com

My personal site, styled as a component datasheet. Built with Astro and hosted on GitHub Pages, deployed automatically by GitHub Actions.

## Everyday use

| I want to… | Do this |
|---|---|
| Preview the site | Double-click **Start.cmd** (Windows) or run `./Start.sh` → opens http://localhost:4321 |
| Post news, an event or an opinion | `npm run note -- "Title" business event`, edit the new file in `src/content/notes/`, set `draft: false` |
| Get the LinkedIn version of a post | `npm run linkedin` (newest) or `npm run linkedin -- <file-name>` → copy `posts/linkedin/<file-name>.txt` |
| Update my résumé | `src/data/business.ts` |
| Add papers or books to the reading map | `src/data/library.ts` (`status`: read / toread / mine) |
| Add photos / GIFs | drop originals into a folder under `media/` (shrunk automatically; GIFs become small looping videos), then set captions and placement in `src/data/media.ts`. See `media/README.md` |
| Music, Now, workbench, hobbies | `src/data/personal.ts` |
| Philanthropy | `src/data/philanthropy.ts` |
| Name, pitch, socials, disclaimer | `src/data/profile.ts` |
| Change research digest topics | `QUERIES` in `scripts/fetch-digest.mjs` |
| Publish | `git add -A && git commit -m "..." && git push` (live in ~1 min) |

Search the project for `TODO` to find everything still to fill in. On the site, those items are highlighted yellow.

Note areas: `business | research | code | personal | philanthropy`. Kinds: `event | opinion | update | release`.

## Automatic updates

Every day at 05:17 Vancouver time, GitHub Actions:
1. pulls new arXiv and Nature papers on my topics (`npm run digest`)
2. refreshes GitHub code stats, private repos included (`npm run stats`)
3. rebuilds and deploys

### Connect the code stats (one time)
1. GitHub → Settings → Developer settings → **Fine-grained personal access tokens** → Generate new token.
   Repository access: **All repositories**. Permissions, read-only: **Metadata**, **Contents**.
2. In this repo: Settings → Secrets and variables → Actions → **New repository secret**,
   name `CODE_STATS_TOKEN`, value = the token.
3. Actions tab → "Build & deploy" → **Run workflow**.

Until then the Code page shows sample numbers, marked as such.

## Hosting

- GitHub repo `timboyuen/timboyuen.github.io` → Settings → Pages → Source: **GitHub Actions**; custom domain `timboyuen.com`, Enforce HTTPS.
- Cloudflare DNS (DNS only, grey cloud): `A @` → 185.199.108.153 / .109.153 / .110.153 / .111.153; `CNAME www` → `timboyuen.github.io`.
- Email: Cloudflare Email Routing `me@timboyuen.com` → Gmail.

## Design

Product truth in `PRODUCT.md`. Design kits used: [impeccable](https://github.com/pbakaus/impeccable) and [oil-ui](https://github.com/oil-oil/oil-ui) (in `.claude/skills/`).
