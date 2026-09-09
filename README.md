# Alėjos namai

Next.js real estate website with an interactive Three.js apartment selector at `/apartamentai` and furnished previews at `/apartamentas/[id]`.

## Development

```sh
npm install
npm run dev
```

The viewer supports mouse or touch orbiting, pinch zoom, camera presets, keyboard controls, and full-screen viewing. Floor and apartment buttons provide accessible alternatives to clicking the model. Browsers without WebGL retain the apartment list and details.

## Visualization data

- `data/inventory.js` supplies the 14 apartment identities, areas, room counts, outdoor spaces, and availability.
- `data/apartment-layouts.js` maps inventory coordinates to selection volumes and derives illustrative interior dimensions.
- `app/components/visualizer/architecture.js` generates the exterior, floor cutaways, furniture, materials, and landscaping locally, without external model or image services.

The exterior and furniture layouts are explicitly illustrative. Replace the schematic geometry and coordinate mapping with verified architectural measurements before presenting them as exact plans.

## Verification

With the development server running:

```sh
npm run test:e2e
npm run build
```

Playwright uses installed Chrome on Windows. Set `PLAYWRIGHT_CHROME_PATH` for another installation. On other platforms, run `npx playwright install chromium` first. `PLAYWRIGHT_BASE_URL` overrides the default `http://localhost:3000`.

Set `NEXT_BUILD_DIR=.next-build` when building alongside the development server to keep their caches separate. Tests cover actual mesh picking, hover synchronization, all apartment routes, filtering, camera controls, mobile input, full-screen focus, and the WebGL fallback.
