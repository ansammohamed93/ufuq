// The variant's scene: dusk atmosphere, the drawing, and a camera that walks through
// the build. Bloom carries the glow, a grade pass adds the vignette and the grain.

import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  Vector3,
  Vector2,
  Color,
  ACESFilmicToneMapping,
} from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/addons/postprocessing/ShaderPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { createSky, createGround, createGrid } from "./atmosphere.js";
import { setPalette } from "./ink.js";

const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const smooth = (t) => {
  const v = clamp(t);
  return v * v * (3 - 2 * v);
};
const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
const lerp = (a, b, t) => a + (b - a) * t;

// Everything a site supplies arrives in `site`: palette, shot table, object
// factory, and the timing of the arrival build. Nothing here knows about ufuq.
const GradeShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.3 },
    uGrain: { value: 0.01 },
    uShadowTint: { value: new Vector3(0.92, 1.02, 0.97) },
    uHighTint: { value: new Vector3(1.04, 1.0, 0.94) },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
  fragmentShader: /* glsl */ `
    varying vec2 vUv;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    uniform vec3 uShadowTint;
    uniform vec3 uHighTint;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 p = vUv - 0.5;
      float v = pow(length(p * vec2(1.12, 1.0)) * 1.42, 2.1);
      c.rgb *= 1.0 - v * uVignette;
      // shadows toward the site's green, highlights toward the sand of the lines
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114));
      c.rgb = mix(c.rgb * uShadowTint, c.rgb * uHighTint, smoothstep(0.15, 0.75, l));
      float n = fract(sin(dot(vUv * (uTime + 1.0), vec2(12.9898, 78.233))) * 43758.5453);
      c.rgb += (n - 0.5) * uGrain;
      gl_FragColor = c;
    }
  `,
};

export function createLightScene(canvas, site) {
  if (!site || !site.palette || !site.shots || !site.createObject) {
    throw new Error("createLightScene needs a site: { palette, shots, createObject }");
  }
  const palette = site.palette;
  const SHOTS = site.shots;
  const INTRO_TO = site.introTo ?? 0.7;
  const INTRO_SECONDS = site.introSeconds ?? 2.6;
  setPalette(palette);

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false, stencil: false });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = palette.exposure;
  renderer.setClearColor(new Color(palette.clear), 1);

  const scene = new Scene();
  const camera = new PerspectiveCamera(38, 1, 0.6, 300);

  const sky = createSky(palette);
  scene.add(sky.mesh);
  const { ground, shadow } = createGround(palette);
  scene.add(ground, shadow);
  const grid = createGrid(palette, {});
  scene.add(grid.lines);
  const villa = site.createObject(palette);
  scene.add(villa.root);

  let width = 1;
  let height = 1;
  let narrow = false;
  // true = copy on the right, model left (Arabic). false mirrors the frame.
  let mirror = true;
  let progress = 0;
  let goal = 0;
  let time = 0;
  let introStart = 0;
  let introOff = false;
  let azimuth = 0;
  let build = 0;
  let forcedIntro = null;
  let forcedClock = null;

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(
    new Vector2(720, 450),
    palette.bloom.strength,
    palette.bloom.radius,
    palette.bloom.threshold
  );
  composer.addPass(bloom);
  const grade = new ShaderPass(GradeShader);
  grade.uniforms.uVignette.value = palette.grade.vignette;
  grade.uniforms.uGrain.value = palette.grade.grain;
  composer.addPass(grade);
  composer.addPass(new OutputPass());

  const dprMax = 1.5;
  function setSize(w, h) {
    width = Math.max(1, Math.floor(w));
    height = Math.max(1, Math.floor(h));
    // A recording can cap the canvas resolution without touching the page, so the
    // DOM type stays sharp while the software renderer keeps up.
    const q = Number(new URLSearchParams(window.location.search).get("q"));
    const cap = q > 0.3 && q <= 1 ? q : 1;
    const dpr = Math.min(window.devicePixelRatio || 1, dprMax) * cap;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);
    composer.setPixelRatio(dpr);
    composer.setSize(width, height);
    narrow = width / height < 0.95;
    camera.fov = narrow ? 50 : 38;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    bloom.resolution.set(width * 0.5, height * 0.5);
  }

  function shotAt(p) {
    for (let i = 0; i < SHOTS.length - 1; i += 1) {
      const a = SHOTS[i];
      const b = SHOTS[i + 1];
      if (p <= b.p || i === SHOTS.length - 2) {
        const t = smooth(clamp((p - a.p) / (b.p - a.p)));
        return {
          r: lerp(a.r, b.r, t),
          elev: lerp(a.elev, b.elev, t),
          az: lerp(a.az, b.az, t),
          tx: lerp(a.tx, b.tx, t),
          ty: lerp(a.ty, b.ty, t),
        };
      }
    }
    return SHOTS[0];
  }

  const target = new Vector3();
  const pos = new Vector3();

  function render(dt) {
    if (forcedClock != null) time = forcedClock;
    else time += dt;
    if (forcedClock != null) progress = goal;
    else progress += (goal - progress) * Math.min(1, dt * 5);
    if (!introStart) introStart = performance.now();
    const secs =
      forcedIntro != null
        ? forcedIntro
        : introOff
          ? INTRO_SECONDS
          : (performance.now() - introStart) / 1000;
    const intro = easeOut(clamp(secs / INTRO_SECONDS));
    build = INTRO_TO * intro + (1 - INTRO_TO) * smooth(clamp(progress / 0.6));

    villa.setBuild(build);
    villa.setPower(clamp((build - 0.18) / 0.72), time);
    villa.setIdle(time);
    grid.material.uniforms.uReveal.value = 0.55 + 0.55 * smooth(clamp(progress / 0.5));
    sky.setGlow(0.42 + 0.20 * smooth(clamp((progress - 0.2) / 0.8)));

    const shot = shotAt(progress);
    azimuth = shot.az + Math.sin(time * 0.17) * 0.03;
    const elev = shot.elev + Math.sin(time * 0.12 + 1.1) * 0.004;
    // The English frame gives the model a little more room: its copy is wider than the
    // Arabic one and sits on the same side the model would otherwise crowd.
    const r =
      (shot.r + Math.sin(time * 0.09) * 0.25) *
      (narrow
        ? (mirror ? site.narrowRadius : site.narrowRadiusLtr) ?? site.narrowRadius ?? 1.55
        : mirror
          ? 1
          : 1.25);
    // The copy sits on the right in Arabic and on the left in English, so the target
    // slides to the other side of the model and the model crosses the frame with it.
    const txBase = narrow ? 0.4 : shot.tx;
    const tx = narrow ? txBase : txBase * (mirror ? 1 : -1.3);
    // Phones stack the copy above the model, so the framing is per direction too:
    // English copy is taller and the model has to sit lower to keep clear of it.
    const ty = narrow
      ? shot.ty +
        (mirror ? site.narrowTargetY ?? 1.4 : site.narrowTargetYLtr ?? site.narrowTargetY ?? 1.4)
      : shot.ty;

    target.set(tx, ty, 0);
    pos.set(
      Math.sin(azimuth) * Math.cos(elev) * r,
      Math.sin(elev) * r + 1.6,
      Math.cos(azimuth) * Math.cos(elev) * r
    );
    camera.position.copy(pos);
    camera.lookAt(target);
    grade.uniforms.uTime.value = Math.floor(time * 24) / 24;

    composer.render();
  }

  function project(anchor) {
    const world =
      anchor === "price" ? new Vector3(2.4, 7.4, 4) : new Vector3(-2.2, 7.2, 0.6);
    const p = world.project(camera);
    return {
      x: (p.x * 0.5 + 0.5) * width,
      y: (-p.y * 0.5 + 0.5) * height,
      visible: p.z > -1 && p.z < 1,
    };
  }

  function setProgress(p) {
    goal = clamp(p);
  }
  // A capture can drive the arrival and the clock itself, so every frame of a
  // recording is a known state instead of whatever the loop happened to land on.
  function setForcedIntro(v) {
    forcedIntro = v;
  }
  function setForcedClock(v) {
    forcedClock = v;
  }
  function skipIntro() {
    introOff = true;
    introStart = -INTRO_SECONDS * 1000;
  }
  function setTheme() {}
  function setMirror(v) {
    mirror = !!v;
  }
  function getBuild() {
    if (introOff) return 1;
    const secs = introStart ? (performance.now() - introStart) / 1000 : 0;
    return INTRO_TO * easeOut(clamp(secs / INTRO_SECONDS)) + (1 - INTRO_TO) * smooth(clamp(progress / 0.6));
  }
  function getAzimuth() {
    return azimuth;
  }
  function dispose() {
    composer.dispose?.();
    renderer.dispose();
  }

  setSize(1, 1);
  return {
    setSize,
    setTheme,
    setMirror,
    setProgress,
    setForcedIntro,
    setForcedClock,
    skipIntro,
    render,
    project,
    getAzimuth,
    getBuild,
    dispose,
  };
}
