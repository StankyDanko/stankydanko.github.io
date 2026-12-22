# Danko's workshop: design language

The site's look, locked by Justin's picks on the board, 2026-12-20. The live values are in `src/index.css`
(`:root` tokens and the `.sd-*` classes); this page says what each one is for. If the two ever disagree,
`src/index.css` is the truth and this page is out of date.

The look comes from The StankyDanko Show: its palette and art are in `~/projects/stankydanko-show/accounts/epk/`
(`brand/BRAND.md`). This site adds a few decisions of its own, marked **site** below.

## Picks that set it (board cards)

| Card | His pick |
|---|---|
| p1-look | A: the show's cartoon look (plum outlines, stink-cloud bands, Stanky speech bubbles) |
| p1-font | Permanent Marker for titles (he rejected Luckiest Guy: "it looks like the Fortnite font") |
| p1-colours | B: green letters with a purple shadow |
| p1-push, p1-push2 | The mycelium network behind the characters in the hero, Meet Stanky and About |

## Type

| Use | Face | Where it comes from | Licence |
|---|---|---|---|
| Titles (`.sd-title`, `.sd-card-title`) | Permanent Marker | `public/fonts/PermanentMarker-Regular.ttf`, self-hosted | Apache 2.0, `public/fonts/PermanentMarker-LICENSE.txt` |
| Body | the system sans (`system-ui`, Tailwind `font-sans`) | no download | none needed |
| Labels, tags, eyebrows (`.sd-label`, `.sd-eyebrow`) | JetBrains Mono | Google Fonts link in `workshop/index.html` | OFL |

Sizes (fluid, `clamp`):

| Role | Size |
|---|---|
| Hero title (h1) | `clamp(52px, 8vw, 96px)` |
| Section titles (h2) | `clamp(34px, 4.5vw, 52px)` |
| Card titles (h3) | 24px project cards, 20px garden cards |
| Hero line | `clamp(17px, 1.6vw, 20px)` |
| Body | 15 to 17px |
| Labels and tags | 12px, uppercase, tracked 0.08em (eyebrows 0.18em, bold) |

Nothing on the page is smaller than 12px.

## Colour

Tokens are CSS custom properties in `src/index.css`.

| Token | Hex | Used for |
|---|---|---|
| `--sd-night` | `#0A0710` | page background |
| `--sd-night-glow` | `#281646` | the glow behind the hero and the show section |
| `--sd-leaf` | `#4ADE80` | Stanky's green: primary buttons, eyebrows, focus ring, links |
| `--sd-title-fill` | `#4ADE80` | **site**: title letters |
| `--sd-title-shadow` | `#A855F7` | **site**: title shadow (a lighter purple than the hoodie, so it reads on night) |
| `--sd-cyan` | `#06B6D4` | screen light; the mycelium's third colour |
| `--sd-purple` | `#9333EA` | Danko's hoodie: ghost-button borders, the scrollbar |
| `--sd-plum` | `#3B0E50` | every outline: cards, title stroke, card shadow |
| `--sd-cloud` | `#D6F2C8` | stink clouds and Stanky's speech bubbles |
| `--sd-lamp` | `#F47215` | the one warm accent: Naptime's Over and the album player |
| `--sd-surface` | `#1A1030` | **site**: card background |
| `--sd-text` / `--sd-dim` | `#ECE8F4` / `#ABA3BF` | **site**: body text / quiet text |

Each project card keeps its own accent colour (in `src/data/projects.ts`) for its title and tag borders.

Measured contrast (2026-12-20 audit): quiet text on a card 7.5:1; speech-bubble text 14.5:1; green on night
10.4:1; the shadow purple `#A855F7` on night 5.1:1.

## Shapes

- **Cards** (`.sd-card`): 3px plum outline, 22px corners, a hard 6px plum shadow down and right.
- **Stink clouds** (`.sd-clouds`): a band of puffy cloud circles with plum outlines, under the hero and over the show section, like the show's banners.
- **Speech bubble** (`.sd-bubble`): cloud-coloured, plum outline; Stanky's line under each project card.
- **Buttons** (`.sd-btn`): pill shape, at least 48px tall; primary is leaf green with a plum underline, ghost is a purple outline. Every tap target is at least 44px.
- **Layout**: content at most 72rem wide; project cards three to a row on a computer, two on a tablet, one on a phone.

## Motion

- **The mycelium network** (`src/components/MyceliumNetwork.tsx`): drifting spores that link up, circuit roots that grow out from behind an anchor (the pair in the hero, the desk picture in Meet Stanky, Danko's card in About) and keep regrowing, and sound-wave tendrils along the bottom. Each copy pauses when it is off screen or the tab is hidden; under "reduce motion" it shows one still frame.
- Cards and the hero fade up once as they scroll in; the reduce-motion setting turns that off.
- Parked, not deleted: `src/parked/SynthwaveLines.tsx` and `src/parked/FooterCanvas.tsx` (see `src/parked/README.md`).

## Words

- Danko speaks on this site, first person: it is his workshop. Stanky only interrupts (the speech bubbles, the Meet Stanky section).
- Stanky is loud and smelly, and to a pot smoker the stink is a compliment.
- The site hints at how Stanky showed up ("Ever since he showed up, they work"); the origin story belongs to the show.
- Use the word "AI" as little as possible. No em dashes. Never promise anything that is not built.

## Lifting this design to another site

`MyceliumNetwork.tsx` is a single React component with no dependencies beyond React: one `<canvas>`, one
`useEffect`, plain Canvas 2D. Taking it to a plain static page means moving the effect body into a small script
that runs on load. The script needs permission to run on that page.
