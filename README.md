# PoolPump3D

A 3D pool-pump diagnostic site — built with [Blood](https://github.com/anomalyco/blood) + [blood-web](https://github.com/anomalyco/blood-web), generated from the public patent record (Google Patents).

**Live:** https://pool-pump-3d.pages.dev

## What it is

- **One interactive 3D pump** (Three.js, procedural geometry — no external model files): orbit, zoom, explode, click any of 12 parts to see what it does, what to check, and the patent that describes it.
- **Five symptom guides**: not priming · won’t start · leaking · noisy · shuts off.
- **Five patents cited** (Google Patents): US3252575A, US4252249A, US8186517B2, US11668329B1, US12655848B2.

## Build

Requirements: Blood 0.0.29 (`blood`), Clang 16+ (the build script is a native Blood program; the site itself is static).

```sh
blood run            # -> dist/
```

Output is a plain static site (`index.html`, `pool-pump-*.html`, `patents/`, `assets/`, `sitemap.xml`, `robots.txt`, `404.html`) — deploy `dist/` to Cloudflare Pages.

## Layout

| Path | What |
|---|---|
| `main.blood` | The whole site generator: pages, copy, head/SEO, sitemap. Uses `web.build.Site` from blood-web. |
| `assets/pump3d.js` | The interactive viewer (Three.js ES module, loaded from jsDelivr; builds the pump from primitives). |
| `assets/pool.css` | Styles. |
| `package.blood` | Blood package manifest, deps pinned to blood-web `98c9d05c`. |

## Notes

- The 3D geometry lives in `assets/pump3d.js` because Blood (0.0.29) has no 3D scene graph; blood-web has a WebGL2 adapter for raw WebGL, but the site generator, copy, routing and SEO are all Blood.
- Schematic model only; parts numbered by us, not by the patents. Not legal advice. Patents with active status are cited for what they disclose, not licensed.
