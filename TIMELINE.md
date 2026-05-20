# Dev timeline

Chronological log of substantive changes in this repository (newest first).

---

## 2026-05-20 21:00 UTC

**Fix broken images on GitHub Pages**

Images were in the repo but HTML used `/images/...` without the `/ipparisalumni` base path. Added `lib/asset-path.ts` and wired all `next/image` sources through it so production builds resolve to `/ipparisalumni/images/...`.

## 2026-05-20 20:00 UTC

**GitHub Pages deployment for public site URL**

Added `.github/workflows/deploy-github-pages.yml` to build the static `out/` export on push to `master` and publish to GitHub Pages. Updated `next.config.ts` with optional `NEXT_PUBLIC_BASE_PATH` (`/ipparisalumni` in CI) and `trailingSlash` for project-site hosting. Documented live URL in README.

## 2026-05-20 17:10 UTC

**Preview no longer fails after advisory npm audit**

Fixed `scripts/npm-security-preflight.ps1` so the moderate-only `npm audit` (PostCSS via Next.js) cannot leave exit code 1 after “Preflight passed,” which caused `Open-Preview.bat` to stop before build/serve. Clarified preflight failure messages in `scripts/open-preview.ps1`.

## 2026-05-20 19:30 UTC

**One-click local preview with npm supply-chain preflight**

Added `Open-Preview.bat` and `Open-Preview-Dev.bat` plus `scripts/open-preview.ps1` and `scripts/npm-security-preflight.ps1` to run Mini Shai-Hulud–style checks, `npm ci` when needed, build `out/`, serve on port 4173, and open the default browser. Documented safe install practices in README and `.npmrc`.

## 2026-05-20 18:00 UTC

**Initial clone of IP Paris Graduate Alumni Google Site**

Rebuilt the four-page association site (Home, Students & Alumni Registration, Industry Partners, About Us) as a Next.js static export in `c:\Users\eliog\Desktop\IPParis`, with Playwright capture for heroes, QR sign-up, footer/social links, and verbatim copy. Local `git` initialized with no remote.
