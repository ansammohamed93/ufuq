// Dusk behind the drawing: a graded sky with a broad ember glow low on the horizon,
// a ground that dissolves into it, and a faint drawing grid that fades with distance.
// No hard deck edge anywhere.

import {
  SphereGeometry,
  PlaneGeometry,
  Mesh,
  LineSegments,
  ShaderMaterial,
  Color,
  Vector3,
  BackSide,
  DoubleSide,
  BufferGeometry,
  Float32BufferAttribute,
} from "three";
import { inkLine } from "./ink.js";

const skyVert = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const skyFrag = /* glsl */ `
  varying vec3 vDir;
  uniform vec3 uBase;
  uniform vec3 uBand;
  uniform vec3 uGlow;
  uniform vec3 uGlowDir;
  uniform float uPower;
  void main() {
    vec3 d = normalize(vDir);
    float h = d.y;
    // One broad light low on the left, falling off across the frame: bright lit air on
    // the model's side, a deeper field on the type side. No horizon edge anywhere.
    float g = max(dot(d, normalize(uGlowDir)), 0.0);
    float side = mix(0.72, 1.0, pow(g, 1.4));
    // crown: clean pale green-blue. Low: warm cream. Nothing in between goes muddy.
    vec3 col = uBase;
    col = mix(col, uBand * side, smoothstep(0.34, 0.02, h));
    float vert = exp(-max(h, 0.0) * 18.0);
    col += uGlow * pow(g, 3.0) * vert * 0.30 * uPower;
    col += uGlow * pow(g, 18.0) * vert * 0.55 * uPower;
    col = mix(col, uBand * 0.86 * side, smoothstep(0.01, -0.30, h));
    float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    col += (n - 0.5) * 0.0035;
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function createSky(palette) {
  const uniforms = {
    uBase: { value: new Color(palette.skyBase) },
    uBand: { value: new Color(palette.skyBand) },
    uGlow: { value: new Color(palette.glow) },
    uGlowDir: { value: new Vector3(...palette.glowDir).normalize() },
    uPower: { value: palette.glowPower },
  };
  const mesh = new Mesh(
    new SphereGeometry(220, 40, 24),
    new ShaderMaterial({
      uniforms,
      vertexShader: skyVert,
      fragmentShader: skyFrag,
      side: BackSide,
      depthWrite: false,
    })
  );
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return {
    mesh,
    setGlow(v) {
      uniforms.uPower.value = v;
    },
    setGlowDirection(x, y, z) {
      uniforms.uGlowDir.value.set(x, y, z).normalize();
    },
  };
}

const groundFrag = /* glsl */ `
  uniform vec3 uNear;
  uniform vec3 uFar;
  uniform float uLightSide;
  varying vec2 vUv;
  varying vec3 vW;
  void main() {
    float r = length(vUv - 0.5) * 2.0;
    // lit from the same side as the sky, so the floor reads as a lit surface
    float l = clamp(0.58 - vW.x / 120.0, 0.0, 1.0);
    // uLightSide scales how much the floor follows the sky's lit side
    vec3 col = mix(uNear, uFar, smoothstep(0.0, 0.85, r)) * (1.0 - uLightSide * 0.30 + uLightSide * 0.60 * l);
    // a touch deeper right under the model, so the low lines always have a ground
    col *= 1.0 - 0.17 * exp(-dot(vW.xz, vW.xz) / 320.0);
    float a = (1.0 - smoothstep(0.10, 0.66, r)) * 0.96;
    gl_FragColor = vec4(col, a);
  }
`;

// The ground is a disc that goes transparent before its own edge, so the model sits
// in haze rather than on a table. The contact shadow is a separate soft ellipse.
export function createGround(palette) {
  const group = new Mesh(
    new PlaneGeometry(260, 260),
    new ShaderMaterial({
      uniforms: {
        uNear: { value: new Color(palette.groundNear) },
        uFar: { value: new Color(palette.groundFar) },
        uLightSide: { value: palette.groundLightSide },
      },
      vertexShader: `varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vW = (modelMatrix * vec4(position,1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: groundFrag,
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
    })
  );
  group.rotation.x = -Math.PI / 2;
  group.position.y = -0.02;
  group.renderOrder = -5;

  const shadow = new Mesh(
    new PlaneGeometry(46, 40),
    new ShaderMaterial({
      uniforms: {
        uA: { value: palette.shadowAlpha },
        uTint: { value: new Color(...palette.shadowColor) },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        varying vec2 vUv; uniform float uA; uniform vec3 uTint;
        void main(){
          vec2 p = (vUv - 0.5) * 2.0;
          float d = length(p * vec2(0.82, 1.0));
          gl_FragColor = vec4(uTint, smoothstep(1.0, 0.05, d) * uA);
        }`,
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
    })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.005;
  shadow.renderOrder = -4;

  return { ground: group, shadow };
}

// A drawing grid: two metre squares, fading out with distance, drawing outward from
// the house as the page scrolls. It gives the model a scale without a table edge.
export function createGrid(palette, { extent = 46, step = 2.6 } = {}) {
  const color = palette.gridColor;
  const opacity = palette.gridOpacity;
  const P = [];
  const T = [];
  const O = [];
  const F = [];
  const n = Math.round(extent / step);
  const push = (x1, z1, x2, z2) => {
    const r1 = Math.hypot(x1, z1);
    const r2 = Math.hypot(x2, z2);
    const f1 = Math.max(0, 1 - r1 / extent) ** 1.6;
    const f2 = Math.max(0, 1 - r2 / extent) ** 1.6;
    const o1 = Math.min(0.95, r1 / extent) * 0.7;
    const o2 = Math.min(0.95, r2 / extent) * 0.7;
    P.push(x1, 0, z1, x2, 0, z2);
    T.push(0, 1);
    O.push(o1, o2);
    F.push(f1, f2);
  };
  for (let i = -n; i <= n; i += 1) {
    const v = i * step;
    if (Math.abs(v) > 16) {
      push(v, -extent, v, extent);
      push(-extent, v, extent, v);
    } else {
      // leave the house's own footprint clear
      push(v, -extent, v, -12);
      push(v, 12, v, extent);
      push(-extent, v, -18, v);
      push(18, v, extent, v);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(P, 3));
  g.setAttribute("aT", new Float32BufferAttribute(T, 1));
  g.setAttribute("aOff", new Float32BufferAttribute(O, 1));
  g.setAttribute("aFade", new Float32BufferAttribute(F, 1));
  const mat = inkLine({ color, opacity, head: 0 });
  const lines = new LineSegments(g, mat);
  lines.frustumCulled = false;
  return { lines, material: mat };
}
