# IP Paris Graduate Alumni (site clone)

Static clone of the [IP Paris Graduate Alumni](https://sites.google.com/view/ipparisgraduatealumni/home) Google Site, rebuilt with Next.js for local versioning and future updates.

This repository is **step 1 only**: a faithful baseline copy. No new features, CMS, or hosting setup yet.

## Pages

| Route | Original |
|-------|----------|
| `/` | Home |
| `/students-alumni-registration` | Students & Alumni Registration |
| `/industry-partners` | Industry Partners |
| `/about-us` | About Us |

## Open local preview in the browser (Windows)

**Double-click** [`Open-Preview.bat`](Open-Preview.bat) in the project folder.

It will:

1. Run an **npm security preflight** (Mini Shai-Hulud / supply-chain checks, `npm audit`)
2. Install with **`npm ci`** only if `node_modules` is missing (lockfile-pinned)
3. Build the static site if needed
4. Serve `out/` and open **http://localhost:4173** in your default browser

For hot-reload development, double-click [`Open-Preview-Dev.bat`](Open-Preview-Dev.bat) (opens http://localhost:3000).

## Run locally (manual)

Prefer lockfile installs and run the preflight first:

```bash
npm run security:preflight
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Supply-chain safety (Mini Shai-Hulud)

Recent [Mini Shai-Hulud](https://www.akamai.com/blog/security-research/mini-shai-hulud-worm-returns-goes-public) npm worm campaigns abused compromised packages and CI tokens. This repo:

- Uses a **reviewed `package-lock.json`** — run **`npm ci`**, not `npm install`, when adding deps
- Runs **`npm run security:preflight`** before preview/install (scans for `router_init.js`, runs `npm audit`)
- Keeps dependencies minimal (Next.js, React, Playwright for capture only)

If preflight fails, do not ignore it: delete `node_modules`, verify `package-lock.json`, and reinstall.

## Production static export

```bash
npm run build
```

Output is written to `out/`. Preview with any static file server, for example:

```bash
npx serve out
```

## Live site (GitHub Pages)

The public site is deployed from the `master` branch via GitHub Actions (`.github/workflows/deploy-github-pages.yml`).

**URL:** [https://eliogereige.github.io/ipparisalumni/](https://eliogereige.github.io/ipparisalumni/)

After you push to `master`, open the repo → **Actions** → wait for **Deploy to GitHub Pages** to finish (usually 1–3 minutes). To rebuild without a code change, run the workflow manually (**Actions** → **Deploy to GitHub Pages** → **Run workflow**).

CI builds with `NEXT_PUBLIC_BASE_PATH=/ipparisalumni` so assets and routes work under the project subpath. Local `npm run build` omits that prefix.

## Re-capture reference from Google Sites

```bash
npm run capture
```

This refreshes `reference/tokens.json` and screenshots (screenshots are gitignored).

## Git

Remote: [github.com/eliogereige/ipparisalumni](https://github.com/eliogereige/ipparisalumni)

## Source

Original site: https://sites.google.com/view/ipparisgraduatealumni/home
