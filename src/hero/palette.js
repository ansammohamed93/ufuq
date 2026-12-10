// A palette is the only colour a site supplies. Everything in the shared hero
// machinery reads these fields; no colour value is written anywhere downstream.

export const PALETTE_FIELDS = {
  // line work
  line: "brightest stroke colour, the drawing itself",
  lineDim: "secondary stroke, railings and inner detail",
  face: "base colour of the solid faces that occlude far edges",
  faceRim: "light that catches a face at a grazing angle",
  // light behind the glazing
  warm: "interior light spilling out of the ground floor",
  warmHot: "lamp hot spot inside a room",
  water: "the pool, if the object has one",
  // air
  skyBase: "the field behind the model, its darkest value",
  skyBand: "the pale haze near the horizon",
  glow: "the low warm light on one side",
  glowDir: "[x, y, z] direction the light comes from",
  glowPower: "0..1 strength of that light",
  // floor
  groundNear: "floor tone at the model",
  groundFar: "floor tone at the horizon, usually close to skyBase",
  groundLightSide: "how much the floor follows the sky's light side, 0..1",
  shadowColor: "[r, g, b] 0..1 tint of the contact shadow",
  shadowAlpha: "0..1 strength of the contact shadow",
  gridColor: "the drawing grid on the floor",
  gridOpacity: "0..1",
  // camera-side post
  clear: "renderer clear colour, hex",
  exposure: "tone mapping exposure",
  bloom: { strength: "0..2", radius: "0..1", threshold: "0..1" },
  grade: { vignette: "0..1", grain: "0..0.05" },
};

const REQUIRED = Object.keys(PALETTE_FIELDS);

export function definePalette(p) {
  const missing = REQUIRED.filter((k) => p[k] === undefined);
  if (missing.length) {
    throw new Error(`palette is missing: ${missing.join(", ")}`);
  }
  return p;
}
