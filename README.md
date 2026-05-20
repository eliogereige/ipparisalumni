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

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production static export

```bash
npm run build
```

Output is written to `out/`. Preview with any static file server, for example:

```bash
npx serve out
```

## Re-capture reference from Google Sites

```bash
npm run capture
```

This refreshes `reference/tokens.json` and screenshots (screenshots are gitignored).

## Git

Local git only — no remote is configured. Add your GitHub account remote when ready.

## Source

Original site: https://sites.google.com/view/ipparisgraduatealumni/home
