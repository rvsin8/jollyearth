# The field index

A small companion to JollyEarth's animated globe. Start with the numbered coordinate plot, or go straight to the places by name. Both lead to the same keyboard-reachable field notes. The URLs also work as direct links (for example, `index.html#tropical-andes`).

Open `index.html` locally. There is nothing to install, no JavaScript to run, and no WebGL fallback to enable.

```sh
cd field-index
python3 build.py
python3 -m unittest -v
```

The original Python renderer uses five existing catalogue records from `src/App.tsx`. The coordinate plot is a reference grid, not a boundary map or a new biodiversity dataset. No external media or mapping service is required. The React globe and GitHub Pages workflow are unchanged.
