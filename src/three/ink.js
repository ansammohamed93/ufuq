// Materials for the light-drawn variant: lines that draw themselves, dark glass
// faces that occlude them, and luminous planes for plates, rooms and water.
// Everything here is a shader, so nothing depends on lights or textures.

import {
  BufferGeometry,
  Float32BufferAttribute,
  EdgesGeometry,
  ShaderMaterial,
  Color,
  Vector3,
  AdditiveBlending,
  DoubleSide,
} from "three";

// The active palette. A site hands its palette to the scene before anything is
// built; every material below reads these values, so no colour lives in here.
export const INK = {
  line: "#ffffff",
  lineDim: "#cccccc",
  dark: "#000000",
  darkRim: "#222222",
  warm: "#ffffff",
  warmHot: "#ffffff",
  pool: "#ffffff",
  haze: "#000000",
};

export function setPalette(palette) {
  INK.line = palette.line;
  INK.lineDim = palette.lineDim;
  INK.dark = palette.face;
  INK.darkRim = palette.faceRim;
  INK.warm = palette.warm;
  INK.warmHot = palette.warmHot;
  INK.pool = palette.water;
  INK.haze = palette.skyBase;
}

const HAZE_NEAR = 34;
const HAZE_FAR = 96;

const lineVert = /* glsl */ `
  attribute float aT;
  attribute float aOff;
  attribute float aFade;
  varying float vProg;
  varying float vFade;
  varying float vDist;
  void main() {
    vProg = aOff + aT * 0.45;
    vFade = aFade;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDist = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const lineFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uReveal;
  uniform float uHead;
  varying float vProg;
  varying float vFade;
  varying float vDist;
  void main() {
    if (vProg > uReveal) discard;
    float head = smoothstep(0.10, 0.0, uReveal - vProg) * uHead;
    float haze = smoothstep(${HAZE_FAR.toFixed(1)}, ${HAZE_NEAR.toFixed(1)}, vDist);
    float a = uOpacity * vFade * mix(0.18, 1.0, haze);
    vec3 col = uColor * (1.0 + head * 2.6);
    gl_FragColor = vec4(col, a + head * 0.45 * vFade);
  }
`;

export function inkLine({ color = INK.line, opacity = 1, head = 1 } = {}) {
  return new ShaderMaterial({
    uniforms: {
      uColor: { value: new Color(color) },
      uOpacity: { value: opacity },
      uReveal: { value: 0 },
      uHead: { value: head },
    },
    vertexShader: lineVert,
    fragmentShader: lineFrag,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
  });
}

// Edges as their own buffer, ordered bottom-up so the drawing goes up the building
// instead of scribbling, with a per-edge start offset for the pen.
export function edgeGeometry(src) {
  const eg = new EdgesGeometry(src, 18);
  const pos = eg.attributes.position.array;
  const n = pos.length / 6;
  const order = [];
  for (let i = 0; i < n; i += 1) order.push({ i, y: (pos[i * 6 + 1] + pos[i * 6 + 4]) / 2 });
  order.sort((a, b) => a.y - b.y);
  const P = new Float32Array(n * 6);
  const T = new Float32Array(n * 2);
  const O = new Float32Array(n * 2);
  const F = new Float32Array(n * 2);
  order.forEach((it, rank) => {
    P.set(pos.subarray(it.i * 6, it.i * 6 + 6), rank * 6);
    T[rank * 2] = 0;
    T[rank * 2 + 1] = 1;
    const off = (rank / Math.max(1, n - 1)) * 0.52;
    O[rank * 2] = off;
    O[rank * 2 + 1] = off;
    F[rank * 2] = 1;
    F[rank * 2 + 1] = 1;
  });
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(P, 3));
  g.setAttribute("aT", new Float32BufferAttribute(T, 1));
  g.setAttribute("aOff", new Float32BufferAttribute(O, 1));
  g.setAttribute("aFade", new Float32BufferAttribute(F, 1));
  return g;
}

// Faces: very dark, faintly lit by the horizon glow, slightly brighter at grazing
// angles. They exist to occlude the far edges, which is what gives a drawing depth.
const fillVert = /* glsl */ `
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vN = normalize(mat3(modelMatrix) * normal);
    vV = normalize(cameraPosition - wp.xyz);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

const fillFrag = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uRim;
  uniform vec3 uKey;
  uniform float uOpacity;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    float d = max(dot(normalize(vN), normalize(uKey)), 0.0);
    float fres = pow(1.0 - max(dot(normalize(vN), normalize(vV)), 0.0), 2.6);
    vec3 col = uBase + uRim * d * 0.55 + uRim * fres * 0.30;
    gl_FragColor = vec4(col, uOpacity + fres * 0.08);
  }
`;

export function inkFill({ base = INK.dark, rim = INK.darkRim, opacity = 0.9, key = [-0.3, 0.25, -1] } = {}) {
  return new ShaderMaterial({
    uniforms: {
      uBase: { value: new Color(base) },
      uRim: { value: new Color(rim) },
      uKey: { value: new Vector3(...key) },
      uOpacity: { value: opacity },
    },
    vertexShader: fillVert,
    fragmentShader: fillFrag,
    transparent: true,
    depthWrite: true,
    side: DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: 2.5,
    polygonOffsetUnits: 6,
  });
}

// A floor plate or slab as a sheet of light: soft in the middle, bright at the rim.
const plateFrag = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    float dx = abs(vUv.x - 0.5) * 2.0;
    float dy = abs(vUv.y - 0.5) * 2.0;
    float e = max(dx, dy);
    float core = smoothstep(1.0, 0.0, e);
    float rim = smoothstep(0.62, 0.985, e) * (1.0 - smoothstep(0.985, 1.0, e));
    float a = uOpacity * (core * 0.26 + rim * 0.62);
    gl_FragColor = vec4(uColor * (core * 0.30 + rim * 0.85), a);
  }
`;

export function plateMaterial({ color = INK.line, opacity = 0.6 } = {}) {
  return new ShaderMaterial({
    uniforms: { uColor: { value: new Color(color) }, uOpacity: { value: opacity } },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: plateFrag,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
  });
}

// A room behind glass: dark at the ceiling, a warm wash on the back wall, a lamp
// hot spot, and a little bounce off the floor. Time drives a very slow flicker.
const roomFrag = /* glsl */ `
  uniform vec3 uWarm;
  uniform float uPower;
  uniform float uTime;
  varying vec2 vUv;
  void main() {
    float y = vUv.y;
    float wall = smoothstep(0.02, 0.30, y) * (1.0 - smoothstep(0.80, 1.0, y) * 0.75);
    float d = distance(vUv, vec2(0.42, 0.66));
    float lamp = pow(max(0.0, 1.0 - d * 2.1), 3.0);
    float floorBounce = smoothstep(0.22, 0.0, y) * 0.45;
    float flick = 0.97 + 0.03 * sin(uTime * 0.7 + vUv.x * 9.0);
    vec3 col = uWarm * (wall * 0.55 + lamp * 1.5 + floorBounce) * uPower * flick;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function roomMaterial({ power = 1, warm = INK.warmHot } = {}) {
  return new ShaderMaterial({
    uniforms: {
      uWarm: { value: new Color(warm) },
      uPower: { value: power },
      uTime: { value: 0 },
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: roomFrag,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    side: DoubleSide,
  });
}
