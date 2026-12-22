# Danko's workshop

I build things, mostly at night. Stanky leans at the monitor and tells me how they smell. This repo is the site where
the work lives: **[stankydanko.github.io](https://stankydanko.github.io/)**.

Stanky is a pot plant, and a loud one. You can meet both of us on
[The StankyDanko Show](https://youtube.com/@StankyDanko) and at [cloudfunder.org](https://cloudfunder.org).

## Two pages

- **The front page** is the lantern boat: one evening with what I built. It is a finished page, `public/index.html`,
  with its two pictures beside it. Do not edit it here; it is built somewhere else and copied in.
- **The workshop**, at [/workshop/](https://stankydanko.github.io/workshop/), is everything below. An old address
  such as `/#naptimes-over` still finds its place there.

## What's on the workshop page

- **The work:** every project I've shipped or I'm building, one card each with its picture, its links and one line
  from Stanky. The list lives in `src/data/projects.ts`.
- **Stanky's garden:** smaller projects and seeds.
- **Naptime's Over:** the heavy metal nursery rhyme album, playable right on the page.
- **Meet Stanky** and **Hi, I'm Danko:** who we are.
- **The mycelium network:** Stanky's roots, moving behind the two of us.

## Build it

React 19, TypeScript, Vite 7, Tailwind CSS 3.4 and Framer Motion 12, on Node 20.

```bash
npm install
npm run dev       # dev server with hot reload
npm run build     # type-check and build to dist/
npm run preview   # serve the built site
npm run lint      # ESLint
```

A push to `main` builds and deploys the site to GitHub Pages (`.github/workflows/`).

## Look and feel

The site wears the show's look: plum outlines, stink clouds, Permanent Marker titles in green with a purple shadow.
Fonts, colours, sizes and the animation are written down in [`docs/DESIGN-LANGUAGE.md`](docs/DESIGN-LANGUAGE.md).

## Licence

All rights reserved. The title font, Permanent Marker, is Apache 2.0 (`public/fonts/PermanentMarker-LICENSE.txt`).
