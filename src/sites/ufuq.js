// ufuq is one consumer of the shared hero: a green-and-sand palette and the villa.
import { definePalette } from "../hero/palette.js";
import { createLightVilla } from "../three/lightVilla.js";

export const ufuqPalette = definePalette({
  line: "#ffffff",
  lineDim: "#f6edda",
  face: "#0d1713",
  faceRim: "#22402f",
  warm: "#ffb070",
  warmHot: "#ffe2b8",
  water: "#8fc8b8",

  // bright air: warm cream low, clean pale green-blue at the crown
  skyBase: "#c3d2cf",
  skyBand: "#f2e6cf",
  glow: "#ffd9a0",
  glowDir: [-1.0, 0.05, -0.3],
  glowPower: 0.22,

  // a lit floor, a touch deeper under the model so the low lines sit on something
  groundNear: "#cabfa6",
  groundFar: "#efe4cd",
  groundLightSide: 0.30,
  shadowColor: [0.35, 0.33, 0.28],
  shadowAlpha: 0.30,
  gridColor: "#ffffff",
  gridOpacity: 0,

  clear: "#c3d2cf",
  exposure: 1.0,
  bloom: { strength: 0.32, radius: 0.22, threshold: 0.78 },
  grade: { vignette: 0.10, grain: 0.006 },
});

// Three shots the camera walks between as the page scrolls.
export const ufuqShots = [
  { p: 0.0, r: 36, elev: 0.2, az: 0.58, tx: 6.0, ty: 4.3 },
  { p: 0.45, r: 34.5, elev: 0.1, az: 0.3, tx: 5.0, ty: 3.4 },
  { p: 1.0, r: 44, elev: 0.36, az: 0.95, tx: 8.4, ty: 4.0 },
];

export const ufuqSite = {
  id: "ufuq",
  palette: ufuqPalette,
  shots: ufuqShots,
  createObject: createLightVilla,
  introTo: 0.7,
  introSeconds: 2.6,
  narrowRadius: 1.35,
  narrowTargetY: 0.4,
  // English on a phone: the copy is taller, so the model sits lower and smaller.
  narrowRadiusLtr: 1.5,
  narrowTargetYLtr: 2.9,
};

// The dark theme gets its own entry, not an inversion of the light one: the same
// drawing at night, warm lines on a green-black air, so the model still reads as a
// glowing edge with a dark mass behind it.
export const ufuqPaletteDark = definePalette({
  line: "#fbf4e2",
  lineDim: "#cdbb95",
  face: "#050b09",
  faceRim: "#28402f",
  warm: "#ffb070",
  warmHot: "#ffe2b8",
  water: "#6fae9f",

  skyBase: "#0a1614",
  skyBand: "#16241f",
  glow: "#ffc98f",
  glowDir: [-1.0, 0.05, -0.3],
  glowPower: 0.5,

  groundNear: "#0b1512",
  groundFar: "#13201c",
  groundLightSide: 0.35,
  shadowColor: [0.02, 0.03, 0.03],
  shadowAlpha: 0.5,
  gridColor: "#ffffff",
  gridOpacity: 0,

  clear: "#0a1614",
  exposure: 1.05,
  bloom: { strength: 0.5, radius: 0.26, threshold: 0.6 },
  grade: { vignette: 0.2, grain: 0.008 },
});

export const ufuqSiteDark = { ...ufuqSite, palette: ufuqPaletteDark };
