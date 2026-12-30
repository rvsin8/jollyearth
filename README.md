# JollyEarth (historical preview)

A small React/Three.js reconstruction of an earlier biodiversity atlas concept. Explore five hardcoded example locations on a rotatable globe, filter by the illustrative biome labels, and open a location detail card. This is not the expanded Earthbound application or a validated conservation dataset.

## Run locally

Node.js 20 or later; install the locked dependencies and build the GitHub Pages-relative path:

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1
# Open /jollyearth/ on the printed local server.
```

Run `JOLLY_CHROMIUM=/path/to/chromium npm run test:browser` against the built preview for local desktop and narrow-screen interaction checks (an existing Chromium binary is required). The location cards and illustrative biome filter are keyboard accessible. Globe rotation is opt-in. Original locations and narrative descriptions are retained as examples, not evidence of measured habitat conditions or species status. No sourced quantitative conservation claims, risk forecasting, species database, live map service, or clinical/research use is provided. The original generated archive was not available for byte-for-byte source restoration.

The existing GitHub Pages workflow publishes on main pushes. A local production build is not proof of deployment. No new live site is needed to evaluate this historical preview.
