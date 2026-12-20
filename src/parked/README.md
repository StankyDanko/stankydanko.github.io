# Parked animations

The portfolio's original background canvases, kept whole and runnable. Justin, card c3-roots (2026-12-20): "I don't
wanna lose the art of the mycelium network, so let's just kind of park it in the project somewhere ... then see how
to incorporate it."

- `SynthwaveLines.tsx`: the faint lines that ran behind the old sections.
- `FooterCanvas.tsx`: the old footer canvas with nodes.
- The mycelium network was parked here too. It came back on 2026-12-20 (cards p1-push, p1-push2) and now lives at
  `src/components/MyceliumNetwork.tsx`, behind the hero, Meet Stanky and About.

See them run: `npm run dev`, then open `/parked.html` (all three, side by side). That page is dev-only: `npm run
build` builds `index.html` alone, so nothing here ships until a component imports it again.
