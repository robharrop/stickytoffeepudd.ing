# stickytoffeepudd.ing

A fast, zero-dependency multi-page static website celebrating sticky toffee pudding—its definitive recipe, surprisingly modern history, and culinary conspiracies. Served with cold clotted cream, obviously.

## Pages

- `index.html` — Front page with interactive pudding illustration and the Accompaniment Tribunal
- `recipe.html` — Scaleable recipe (Sharrow Bay, Dark & Treacly, and Hopkinson Grill styles), sauce-generosity slider, unit toggle, checkable ingredients, and built-in bake timers
- `history.html` — Chronological timeline from wartime Canadian airmen to Sharrow Bay and Cartmel Village Shop
- `conspiracies.html` — Declassified dossier with clickable redactions

## Local Preview

```bash
python3 -m http.server 4321
```

Then open [http://localhost:4321](http://localhost:4321).

## Deploy

Upload the directory as-is to any static host (Cloudflare Pages, Netlify, GitHub Pages, Vercel) with no build step required.
