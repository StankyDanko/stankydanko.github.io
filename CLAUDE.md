# Danko's workshop (StankyDanko portfolio)

This repo is the portfolio site of Danko, the builder in The StankyDanko Show. It is his workshop: the projects he
built, each with its picture. Stanky, his loud pot plant and coding companion, leans at the monitor and comments on
each one.

| | |
|---|---|
| **Live** | https://stankydanko.github.io/ (the lantern boat), https://stankydanko.github.io/workshop/ (this site) |
| **Front page** | `public/index.html`, built in `~/projects/dankmire-boat` (private): `node build.mjs`, then `node tools/public.mjs <this checkout>`. Never edit the copy here |
| **Repo** | https://github.com/StankyDanko/stankydanko.github.io (**PUBLIC**) |
| **Deploy** | A push to `main` runs `.github/workflows/deploy.yml`, which publishes to GitHub Pages in about 2 minutes |
| **The show** | `~/projects/stankydanko-show/` (universe, art, brand, accounts) |
| **Board project** | `StankyDanko` (`~/tools/board/board`, skill `session-board`) |

## Rails: read before acting

1. Work on a branch. Never commit straight to `main`.
   - Why: a push to `main` publishes the live site.
2. Push nothing (branch or `main`) until Justin says yes on a board card.
   - Why: the repo is public, so even a branch push is published.
3. Put screenshots at 390, 768 and 1440 wide on that card. Look at every screenshot yourself before you post it.
4. Run `npm run lint` and `npm run build` before the push. Read each exit status; both must be 0.
5. Add files by name. Never run `git add -A` or `git add .`.
   - Why: the git-ignored private folders below must never reach the public repo.
6. Take pictures only from the show's approved sources: `~/projects/stankydanko-show/art/APPROVED.json` and
   `~/projects/stankydanko-show/accounts/epk/`.
7. Write no em dashes in site copy or docs.
8. Use the word "AI" as little as possible in site copy.
9. Leave `campaign/` alone. The stankydanko-show session owns accounts and campaign material (since 2026-12-20).
10. Do not link Patreon until Justin says so. Its live tiers are in
    `~/projects/stankydanko-show/accounts/epk/patreon/PATREON.md`; the July tiers in `campaign/` are superseded.

## The universe, as it applies here

The show's universe (`~/projects/stankydanko-show/universe/UNIVERSE.md`) puts the portfolio this way: "the garden
itself, signed StankyDanko. Danko commits; Stanky smells."

- **Danko speaks.** The site is first person, in his voice: warm, short, plain about what each project does.
- **Stanky interrupts.** He gets one speech-bubble line per project card (`stanky` in `src/data/projects.ts`) and the
  Meet Stanky section. To a pot smoker the stink is a compliment, so his lines brag about it.
- **The origin is the show's.** The site only hints at how Stanky showed up ("Ever since he showed up, they work").
  The show writes the origin story; this site follows it, never leads it.
- **The work stays the star.** Project descriptions are plain, not in character.

## Quick start

```bash
npm install
npm run dev       # Vite dev server with hot reload
npm run build     # tsc -b && vite build -> dist/
npm run preview   # serve dist/ locally
npm run lint      # ESLint
```

Stack: React 19, TypeScript 5.9 (strict), Vite 7, Tailwind CSS 3.4, Framer Motion 12, Node 20.

## The workshop page, top to bottom (`workshop/index.html`)

| Section | Component | Anchor |
|---|---|---|
| Nav | `src/components/Nav.tsx` | |
| Hero: "Danko's workshop", the pair, three buttons (See the work, Meet Stanky, Meet Danko) | `Hero.tsx` | top |
| The work: every headliner card, three to a row | `App.tsx` + `Headliners/HeadlinerCard.tsx` | `#work` |
| Stanky's garden: the small projects | `Garden.tsx` | `#garden` |
| Meet Stanky: the show, YouTube, cloudfunder.org, X | `Show.tsx` | `#show` |
| Hi, I'm Danko: about the builder | `About.tsx` | `#about` |
| Album player, fixed to the bottom of the screen | `AlbumPlayer.tsx` + `hooks/useAudioPlayer.ts` | |

The mycelium network (`MyceliumNetwork.tsx`) runs behind the hero, Meet Stanky and About.

Special cards: Naptime's Over adds a track list and a Press play button (`Headliners/NaptimesOver.tsx`); OMNI shows
its video (`Headliners/OmniCard.tsx`); ZenoType shows a live typing demo (`Headliners/ZenoTypeDemo.tsx`).

## Projects

`src/data/projects.ts` is the truth: `headliners` (14 on 2026-12-20) and `gardenProjects` (7). Count the arrays; do
not copy a count from a doc. Each headliner has a picture in `public/images/` and a `stanky` line.

To add a project:

1. Add its entry to `headliners` or `gardenProjects`.
2. Put its picture in `public/images/`.
3. For a headliner, write its `stanky` line.
4. Check the card at 390, 768 and 1440 wide.

## Design

Fonts, colours, sizes, shapes and motion: `docs/DESIGN-LANGUAGE.md`. The live values are in `src/index.css`
(`--sd-*` tokens and `.sd-*` classes). In short: the show's cartoon look, Permanent Marker titles in green with a
purple shadow, plum outlines, stink clouds, Stanky speech bubbles.

Code conventions: React 19 automatic JSX (no `import React`), function components with hooks, Tailwind classes plus
the `.sd-*` classes, Framer Motion for scroll reveals, named exports, strict TypeScript.

## Parked work

`src/parked/` keeps the two old background canvases (`SynthwaveLines.tsx`, `FooterCanvas.tsx`) whole and runnable.
See them with `npm run dev`, then `/parked.html`. That page is dev-only and is not built into the site.

## Private folders (git-ignored, never pushed)

`campaign/` (funding plans; owned by the stankydanko-show session), `_design/` (design-round mocks and card
pictures; excluded in `.git/info/exclude`), `karaoke/` (generated media, 189MB), `grok-images/`, `gemini-images/`,
`ukko-variants/`, `ukko-promo/` (image-generation working folders), `AUDIT.md`.

## History

- 2026-03-16: brand revival (synthwave, JetBrains Mono). Its spec and plan in `docs/superpowers/` are history now.
- 2026-12-20: rebuilt as Danko's workshop in the show's style (board cards p1-look to p1-push4), live at `efdf6a5`.
