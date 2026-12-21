# jollyearth

Earthbound is an interactive global biodiversity field atlas for exploring biomes, conservation hotspots, species, and environmental change.

## This branch: a field index without a globe

[Open the Field Index folder](field-index/) and open its `index.html` locally. Use the coordinate plot or jump straight to a place by name; both lead to the same keyboard-reachable notes. It runs without JavaScript, WebGL or map requests. Five existing catalogue entries are included, not a new biodiversity dataset. The [build and test commands](field-index/README.md) are in the folder.

## Live site

https://rvsin8.github.io/jollyearth/

## What is in this repo

- Deployable static site in `index.html`
- Interactive biome filters and hotspot map
- Biodiversity hotspot detail panel
- Species, threat, and field-note content
- Responsive layout
- GitHub Pages deployment workflow

Every push to `main` deploys through `.github/workflows/deploy.yml`.

## Source note

This is a reconstructed, deployable source version based on the Earthbound project specification and deployed prototype. The original generated source archive was not available for direct export, so this is not represented as a byte-for-byte copy.
