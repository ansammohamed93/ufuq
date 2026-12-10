# The shared hero

One hero engine, one object module and one palette per site. Everything in this
folder is site-agnostic: it draws whatever object it is handed, in whatever
colours it is handed, along whatever camera path it is handed.

## What a site supplies

A site is a single module (`src/sites/ufuq.js` is the reference):

```js
export const site = {
  id: "ufuq",
  palette,          // see below
  shots,            // camera keyframes, see below
  createObject,     // (palette) => { root, setBuild(v), setPower(v, time), setIdle(time) }
  introTo: 0.7,     // how much of the build happens before any scrolling
  introSeconds: 2.6,// how long that arrival takes
  narrowRadius: 1.55,  // optional: camera pull-back on phones (copy on the right)
  narrowTargetY: 1.4,  // optional: camera look-at lift on phones
  narrowRadiusLtr: 1.5,     // optional: the same for left-to-right copy
  narrowTargetYLtr: 2.9,
};
```

`createLightScene(canvas, site)` is the only entry point the page uses.

## What a palette must define

Defined in `palette.js`; `definePalette()` throws on a missing field, so a new
site fails loudly rather than rendering in the last site's colours.

| field | meaning |
| --- | --- |
| `line`, `lineDim` | the stroke colours: the brightest thing in the frame and its secondary |
| `face`, `faceRim` | the solid faces that occlude far edges, and the light that catches them |
| `warm`, `warmHot`, `water` | interior light, lamp hot spot, pool |
| `skyBase`, `skyBand` | the field behind the model and the pale haze near the horizon |
| `glow`, `glowDir`, `glowPower` | the one low light: colour, direction, strength |
| `groundNear`, `groundFar` | floor tone at the model and at the horizon |
| `groundLightSide` | how much the floor follows the sky's lit side (0..1) |
| `shadowColor`, `shadowAlpha` | the contact shadow under the model |
| `gridColor`, `gridOpacity` | the drawing grid |
| `clear`, `exposure` | renderer clear colour and tone mapping |
| `bloom` | `{ strength, radius, threshold }` |
| `grade` | `{ vignette, grain }` |

Rule of thumb: `line` must stay far brighter than `skyBase` and `groundNear`,
otherwise the drawing stops being the subject. If a palette opens the
background up, raise `bloom.strength` and lower `bloom.threshold` with it.

## What an object module must expose

```js
createObject(palette) => {
  root,                  // a THREE.Object3D added to the scene
  setBuild(v),           // v 0..1 draws the object; every part has a t0..t1 slice
  setPower(v, time),     // v 0..1 switches interior light on; time drives flicker
  setIdle(time),         // per-frame animation that is not the build (water, etc.)
}
```

Build the object out of `inkLine` (self-drawing strokes), `inkFill` (dark faces
that occlude), `plateMaterial` (a sheet of light) and `roomMaterial` (warm light
behind glass), all from `src/three/ink.js`. Order the parts by the build slices
you want: the arrival reads as construction only if the slices are staggered.

## Camera

`shots` is an array of `{ p, r, elev, az, tx, ty }`: progress, camera radius,
elevation, azimuth, and the look-at point's x and y. The camera eases between
them with a smoothstep on `p`, then adds a slow idle drift (small, so a
deliberate crop never turns into an accidental one).

## Direction and theme

Two things flip the frame without touching the palette:

- `scene.setMirror(bool)`. `true` is the Arabic frame: the copy sits on the
  right, so the look-at point slides right and the model stands left. `false`
  puts the target on the other side and pulls the camera back (target x times
  -1.3, radius times 1.25), because English copy is wider and sits on the left.
  Phones use their own numbers instead, from `narrowRadius`/`narrowTargetY` and
  `narrowRadiusLtr`/`narrowTargetYLtr`: the copy stacks above the model, and
  English copy is taller, so the model sits lower and smaller.

The English page also needs its own type zone in CSS (`src/styles/home.css`,
the `[dir="ltr"]` blocks): a column against the gutter instead of the centred
`.container`, a headline one size down and a paragraph that stops short of the
model. A mirrored Arabic layout is not enough; the two languages are different
amounts of text.
- The theme. A site may carry a second palette (`ufuqPaletteDark`) and a site
  object built from it (`ufuqSiteDark`). The palette is read once, when the
  scene is built, so a theme flip **rebuilds** the scene on the other palette
  instead of tinting the live one; `HeroStage` keeps the scroll position across
  the rebuild so the model does not replay its arrival. The page also has to
  restyle its own copy for the dark theme (see the `[data-theme="dark"]` block at
  the end of `src/styles/home.css`): light type, a dark scrim instead of a cream
  one, and the chips turned to dark glass.

A dark palette is not an inversion of the light one. Keep `line` and `glow`
bright and warm, drop `skyBase` and `groundNear` almost to black, and raise
`bloom.strength` (0.5 against 0.32) with a lower `threshold` so the edges still
read as light drawn on dark.

## Capture

Stills, deterministic (capture mode freezes the clock, so every still is a known
frame):

```bash
npx vite preview --port 4173 &
node shot.mjs out.png 0.45          # 1440x900, one still
node shots.mjs '[{"out":"a.png","p":0,"lang":"en","theme":"dark","w":390,"h":844}]'
```

`shots.mjs` takes a list and sets `ufuq:lang` and `ufuq:theme` in localStorage
before the app boots, so a still can be a real English or dark-theme frame
rather than the default one.

Recording, frame by frame, then encode:

```bash
node frames.mjs /tmp/fr 120 30 0    # count fps start
ffmpeg -framerate 30 -i /tmp/fr/f%04d.jpg -c:v libx264 -pix_fmt yuv420p -crf 20 out.mp4
```

Software WebGL renders at roughly a frame per second, so a real-time screen
recording stutters. Driving `window.__heroSetProgress(p, introSecs, clockSecs)`
per frame and encoding at 30fps gives the true camera and the true build.
`?q=0.8` caps the canvas pixel ratio so the software renderer keeps up; the DOM
type stays sharp at full resolution.

## Adding a site

1. Copy `src/sites/ufuq.js`, change the palette and the shot table.
2. Write an object module with the four methods above.
3. Point the page at the new site module.
4. Nothing in `src/hero/` or `src/three/ink.js` should need to change.
