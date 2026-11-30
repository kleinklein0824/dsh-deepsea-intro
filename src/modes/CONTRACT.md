# Renderer contract

Each `src/modes/*.js` file exports `createRenderer(canvas, options)` and metadata.

```js
export const meta = { id, title, description, duration, hold, holdUntil, interactive }
export function createRenderer(canvas, options) {
  return { resize(width,height,dpr), render(seconds,pointer), finish(target), getPhase(seconds), dispose() }
}
```

- `options`: `{ width, height, dpr, particleScale, reducedMotion, logo, seed }`.
- `logo`: `{ width: 24, height: 18, points: [{x,y,edge}], path }`, coordinates in the SVG's 24×18 viewBox; scale to each renderer's viewport. The whale faces left with tail at upper right.
- `src/core/whale.js` will export `loadWhaleLogo()` (async), `sampleWhalePoints(imageData, width, height, count, seed)`, and `createGlowSprite(color, size)`. `src/core/particles.js` exports `random(seed)`, `clamp(value,min,max)`, `smoothstep(a,b,value)`, `easeInOutCubic(value)`, `easeOutCubic(value)`, `springStep(particle, dt, stiffness, damping)` with x/y/tx/ty/vx/vy. `src/core/grid.js` exports `SpatialGrid` with constructor(cellSize), `clear()`, `insert(item,x,y)`, `nearby(x,y,radius)` returning an array.
- Await logo in the renderer factory or use supplied logo directly. Renderer creation can be synchronous; use the supplied `logo` and do not re-fetch assets.
- `render(seconds,pointer)` is called by shared RAF, seconds starts at zero. `pointer` is `{x,y,active}` in CSS pixels relative to canvas, or null. No private RAF.
- `duration` metadata is in seconds. `hold:true` means wait for finishLoading or `holdUntil`; `finish(target)` sets the exit state and returns exit duration in seconds. target is `{x,y}` CSS pixels or null.
- `getPhase(seconds)` returns a short English phase label.
- `resize` must keep rendering usable. `dispose` must release resources/listeners; runtime owns input listeners.
- Pure JavaScript, no JSX. Every renderer must handle reducedMotion, but runtime also provides a static fallback.
- Each renderer owns only its canvas. No remote assets, no global CSS, no timers left behind.
