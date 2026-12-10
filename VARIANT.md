# ufuq hero, variant B: the villa drawn in light

A second, competing version of the ufuq home hero, kept beside the first one so the
owner can pick a direction. Only the hero changed; the rest of the site and the
other eleven repos are untouched.

## Run it

    npm install
    npm run dev -- --port 5173
    npm run build        # writes docs/

Captures: `node shot.mjs out.png 0.45 1440 900 5000` with `npx vite preview --port 4173`
already running. `?p=0.45` in the URL freezes the scroll state, so a headless
screenshot is deterministic instead of catching the camera mid-move.

## What is new

- `src/three/ink.js` - the line and face shaders. Edges carry their own draw
  progress, so they are drawn along their length rather than faded in. Faces are
  near-black glass that occlude the far edges, which is what gives the drawing depth.
  Also the plate shader (slabs as sheets of light) and the room shader (lit interiors).
- `src/three/atmosphere.js` - graded dusk sky with a tight ember band at the horizon,
  a ground disc that goes transparent before its own edge, a contact shadow, and a
  drawing grid that fades with distance.
- `src/three/lightVilla.js` - the villa as line work: base board, columns, walls,
  glazing with mullions, interior room with furniture silhouettes, upper volume,
  roof, three lit windows plus one on the side, terrace rail, pool and coping,
  roof light well. Every part owns a slice of the build.
- `src/three/lightScene.js` - camera shot table (wide, push in and drop, pull back
  high), idle orbit, bloom plus a grade pass (vignette, split tone, grain).
- `src/components/HeroStage.jsx` - imports lightScene instead of villaScene, and
  honours `?p=` for captures.

The first version's `villa.js`, `villaScene.js` and `sky.js` are still in the tree,
unused, so the two can be swapped back and forth by changing one import.

## Honest state

p=0 and p=1 are the strong frames. p=0.45 is a deliberate close low angle and it
crops the left third of the house; it reads as standing in the garden rather than
as a picture of the whole villa. The pool is quiet, not luminous. There are no real
reflections: the glazing is a sheen, not an environment map. Bloom is one pass at
half resolution; on a weak phone the dpr cap is 1.5 and bloom is the first thing to
cost frames.
