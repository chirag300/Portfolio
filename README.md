# Chirag Seth: research portfolio

An interactive, story-style portfolio: a playable cold-chain routing simulation, a dotted globe that turns through each chapter, research papers with live figures, industry roles, teaching and mentors.

## Edit the content

Every fact on the page lives in `src/data/content.js`: chapters, papers, roles, courses, people and links. Change it there and the page follows.

## Run it locally

```sh
npm install
npm run dev      # live preview at http://localhost:5173
npm run build    # static site in dist/, prerendered so it reads without JavaScript
```

## Hosting

`.github/workflows/deploy.yml` builds the site and publishes `dist/` to GitHub Pages on every push to `main`. In the repository's Settings > Pages, set Source to "GitHub Actions" once.

## Stack

React 19 and Vite, d3-geo for the globe (land points precomputed by `scripts/land-dots.mjs`), canvas for the live figures, Mona Sans. Design system: Hallmark, theme Midnight.
