# Parked animations

The portfolio's original canvases, kept whole and runnable while the site is rebuilt in the show's style.
Justin, card c3-roots (2026-12-20): "I don't wanna lose the art of the mycelium network, so let's just kind of
park it in the project somewhere ... then see how to incorporate it."

- `MyceliumNetwork.tsx`: the organic node network (the old hero background).
- `SynthwaveLines.tsx`: the faint lines behind the sections.
- `FooterCanvas.tsx`: the footer canvas with nodes.

See them run: `npm run dev`, then open `/parked.html`. That page is dev-only: `npm run build` builds
`index.html` alone, so nothing here ships until a component imports it again.
