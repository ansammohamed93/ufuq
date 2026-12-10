// The villa as a drawing given light: luminous edges, near-black faces, thin sheets
// of light for the plates, warm rooms behind the glazing, and a pool that is one
// plane. Nothing here is a solid mass; the mass is the dark between the lines.

import {
  Group,
  Mesh,
  MeshBasicMaterial,
  BoxGeometry,
  PlaneGeometry,
  LineSegments,
  ShaderMaterial,
  Color,
  DoubleSide,
  AdditiveBlending,
} from "three";
import { inkLine, inkFill, edgeGeometry, plateMaterial, roomMaterial, INK } from "./ink.js";

const easeOut = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

export function createLightVilla() {
  const root = new Group();
  const parts = [];
  const rooms = [];
  let spillMat = null;

  const part = (obj, t0, t1, motion = "none", h = 0) => {
    root.add(obj);
    const rec = { obj, t0, t1, motion, h, baseY: obj.position.y, baseX: obj.position.x };
    parts.push(rec);
    return rec;
  };

  // A box drawn as ink: dark face + self-drawing edges, optionally a lit top plate.
  function box({
    w, h, d, x = 0, y = 0, z = 0, t0, t1, motion = "none", line = INK.line,
    opacity = 0.95, fill = 0.92, plate = 0, rotY = 0, lineOpacity,
  }) {
    const g = new Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    const geo = new BoxGeometry(w, h, d);
    if (fill > 0) {
      const face = new Mesh(geo, inkFill({ opacity: fill }));
      g.add(face);
    }
    const mat = inkLine({ color: line, opacity: lineOpacity ?? opacity });
    const lines = new LineSegments(edgeGeometry(geo), mat);
    lines.frustumCulled = false;
    g.add(lines);
    if (plate > 0) {
      const p = new Mesh(new PlaneGeometry(w * 0.995, d * 0.995), plateMaterial({ color: line, opacity: plate }));
      p.rotation.x = -Math.PI / 2;
      p.position.y = h / 2 + 0.004;
      p.renderOrder = 2;
      g.add(p);
    }
    const rec = part(g, t0, t1, motion, h);
    rec.mat = mat;
    return rec;
  }

  // Warm light behind glass. Sits inside the shell and adds, never occludes.
  function room({ w, h, x, y, z, rotY = 0, power = 1, t0, t1 }) {
    const m = roomMaterial({ power });
    const p = new Mesh(new PlaneGeometry(w, h), m);
    p.position.set(x, y, z);
    p.rotation.y = rotY;
    p.renderOrder = 3;
    const g = new Group();
    g.add(p);
    const rec = part(g, t0, t1, "none");
    rooms.push({ mat: m, power });
    return rec;
  }

  // An opening in a facade: warm plane, a frame that stands proud, and a mullion.
  function window({ w, h, x, y, z, t0, t1, rotY = 0, vertical = true }) {
    const g = new Group();
    g.position.set(x, y, z);
    g.rotation.y = rotY;
    const recess = new Mesh(
      new PlaneGeometry(w + 0.2, h + 0.2),
      new MeshBasicMaterial({ color: new Color("#030c09") })
    );
    recess.position.z = 0.004;
    recess.renderOrder = 2;
    g.add(recess);
    const glass = new Mesh(new PlaneGeometry(w, h), roomMaterial({ power: 0.85 }));
    glass.position.z = 0.012;
    glass.renderOrder = 3;
    g.add(glass);
    rooms.push({ mat: glass.material, power: 0.85 });
    const frameMat = inkLine({ color: INK.line, opacity: 0.85, head: 0 });
    const fg = new BoxGeometry(w + 0.16, h + 0.16, 0.02);
    const frame = new LineSegments(edgeGeometry(fg), frameMat);
    frame.frustumCulled = false;
    g.add(frame);
    const mg = new BoxGeometry(vertical ? 0.03 : w, vertical ? h : 0.03, 0.02);
    const mull = new LineSegments(edgeGeometry(mg), frameMat);
    mull.position.z = 0.02;
    mull.frustumCulled = false;
    g.add(mull);
    const rec = part(g, t0, t1, "none");
    rec.mat = frameMat;
    return rec;
  }

  // ---- ground floor -------------------------------------------------------
  const W = 13.6;
  const D = 10.6;
  const H1 = 3.35;

  box({ w: 16, h: 0.26, d: 18, y: 0.13, t0: 0.0, t1: 0.09, plate: 0.18 });
  // three columns carrying the front overhang
  [-4.6, 0, 4.6].forEach((x, i) => {
    box({ w: 0.24, h: H1, d: 0.24, x, y: H1 / 2 + 0.26, z: 5.05, t0: 0.09 + i * 0.012, t1: 0.19 + i * 0.012, motion: "rise", fill: 0.6, lineOpacity: 1 });
  });

  box({ w: 0.34, h: H1, d: D, x: -W / 2, y: H1 / 2 + 0.26, z: 0, t0: 0.15, t1: 0.27, motion: "rise" });
  box({ w: 0.34, h: H1, d: D, x: W / 2, y: H1 / 2 + 0.26, z: 0, t0: 0.16, t1: 0.28, motion: "rise" });
  box({ w: W, h: H1, d: 0.34, x: 0, y: H1 / 2 + 0.26, z: -D / 2, t0: 0.17, t1: 0.29, motion: "rise" });
  // the entry pier, so the front is not one long pane
  box({ w: 1.5, h: H1, d: 0.34, x: 4.1, y: H1 / 2 + 0.26, z: D / 2 - 0.1, t0: 0.19, t1: 0.30, motion: "rise" });

  // glazing: a dark sheet, a room behind it, mullions in front of it
  const glassG = new Group();
  glassG.position.set(-1.6, H1 / 2 + 0.26, D / 2);
  const glass = new Mesh(
    new PlaneGeometry(8.2, H1 - 0.2),
    new ShaderMaterial({
      uniforms: { uTint: { value: new Color("#0d1c1a") }, uA: { value: 0.42 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        varying vec2 vUv; uniform vec3 uTint; uniform float uA;
        void main(){
          float sheen = smoothstep(0.55, 0.0, abs(vUv.y - 0.78)) * 0.16
                      + smoothstep(0.35, 0.0, abs(vUv.x - 0.18)) * 0.05;
          gl_FragColor = vec4(uTint + sheen, uA + sheen);
        }`,
      transparent: true,
      depthWrite: false,
      side: DoubleSide,
    })
  );
  glass.renderOrder = 4;
  glassG.add(glass);
  const mullMat = inkLine({ color: INK.line, opacity: 0.7, head: 0 });
  for (let i = 0; i <= 4; i += 1) {
    const mg = new BoxGeometry(0.05, H1 - 0.2, 0.05);
    const m = new LineSegments(edgeGeometry(mg), mullMat);
    m.position.set(-4.1 + i * 2.05, 0, 0.02);
    m.frustumCulled = false;
    glassG.add(m);
  }
  const recGlass = part(glassG, 0.24, 0.36);
  recGlass.mat = mullMat;

  room({ w: 8.2, h: H1 - 0.2, x: -1.6, y: H1 / 2 + 0.26, z: D / 2 - 3.6, power: 1, t0: 0.28, t1: 0.4 });
  const innerG = new Group();
  const innerMat = inkLine({ color: INK.line, opacity: 0.4, head: 0 });
  [[8.0, 0.06, 0.06, 0.45], [8.0, 0.06, 0.06, H1 - 0.15]].forEach(([w, h, d, y]) => {
    const b = new LineSegments(edgeGeometry(new BoxGeometry(w, h, d)), innerMat);
    b.position.set(-1.6, y, 1.2);
    b.frustumCulled = false;
    innerG.add(b);
  });
  const recInner = part(innerG, 0.34, 0.44);
  recInner.mat = innerMat;
  // furniture silhouettes: they cut the room glow into shapes with depth
  box({ w: 2.3, h: 0.75, d: 0.9, x: -3.4, y: 0.62, z: 2.2, t0: 0.3, t1: 0.4, fill: 1, lineOpacity: 0.25 });
  box({ w: 0.9, h: 1.15, d: 0.9, x: 0.4, y: 0.83, z: 1.6, t0: 0.31, t1: 0.41, fill: 1, lineOpacity: 0.2 });
  box({ w: 1.7, h: 0.55, d: 1.7, x: 2.9, y: 0.53, z: 2.6, t0: 0.32, t1: 0.42, fill: 1, lineOpacity: 0.2 });

  // light spilling out of the door onto the paving
  const spill = new Mesh(
    new PlaneGeometry(3.8, 2.4),
    new ShaderMaterial({
      uniforms: { uC: { value: new Color(INK.warm) }, uA: { value: 0.0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        varying vec2 vUv; uniform vec3 uC; uniform float uA;
        void main(){
          float f = smoothstep(0.0, 1.0, vUv.y) * (1.0 - smoothstep(0.35, 1.0, abs(vUv.x - 0.5) * 2.0));
          gl_FragColor = vec4(uC * f, f * uA);
        }`,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      side: DoubleSide,
    })
  );
  spill.rotation.x = -Math.PI / 2;
  spill.position.set(2.6, 0.28, 6.9);
  spill.renderOrder = 5;
  spillMat = spill.material;
  part(spill, 0.34, 0.46);

  // ---- upper floor --------------------------------------------------------
  box({ w: 15.6, h: 0.3, d: 12.6, y: H1 + 0.42, t0: 0.40, t1: 0.48, motion: "drop", plate: 0.2 });
  const UY = H1 + 0.57;
  const UH = 2.85;
  box({ w: 9.2, h: UH, d: 8.2, x: -2.2, y: UY + UH / 2, z: -1.1, t0: 0.46, t1: 0.56, motion: "rise" });
  // roof: a thin plate with a real overhang
  box({ w: 10.6, h: 0.24, d: 9.6, x: -2.2, y: UY + UH + 0.12, z: -1.1, t0: 0.58, t1: 0.64, motion: "drop", plate: 0.18 });

  window({ w: 1.7, h: 1.55, x: -5.3, y: UY + 1.5, z: 3.02, t0: 0.52, t1: 0.58 });
  window({ w: 1.7, h: 1.55, x: -2.2, y: UY + 1.5, z: 3.02, t0: 0.53, t1: 0.59 });
  window({ w: 1.7, h: 1.55, x: 0.9, y: UY + 1.5, z: 3.02, t0: 0.54, t1: 0.60 });
  window({ w: 1.5, h: 1.95, x: -6.72, y: UY + 1.45, z: -1.1, t0: 0.55, t1: 0.61, rotY: Math.PI / 2 });

  // terrace rail: posts and a top line, nothing solid
  const railG = new Group();
  const railMat = inkLine({ color: INK.line, opacity: 0.55, head: 0 });
  for (let i = 0; i <= 9; i += 1) {
    const pg = new BoxGeometry(0.05, 1.02, 0.05);
    const p = new LineSegments(edgeGeometry(pg), railMat);
    p.position.set(-7.2 + i * 1.6, H1 + 0.42 + 0.51, 6.05);
    p.frustumCulled = false;
    railG.add(p);
  }
  const topG = new BoxGeometry(14.6, 0.05, 0.05);
  const topLine = new LineSegments(edgeGeometry(topG), railMat);
  topLine.position.set(0, H1 + 0.42 + 1.02, 6.05);
  topLine.frustumCulled = false;
  railG.add(topLine);
  const recRail = part(railG, 0.64, 0.70);
  recRail.mat = railMat;

  // ---- site ---------------------------------------------------------------
  const pool = new Mesh(
    new PlaneGeometry(7.2, 3.8),
    new ShaderMaterial({
      uniforms: { uC: { value: new Color("#3d7a6d") }, uT: { value: 0 }, uA: { value: 0 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        varying vec2 vUv; uniform vec3 uC; uniform float uT; uniform float uA;
        void main(){
          float ripple = 0.5 + 0.5 * sin(vUv.y * 46.0 + uT * 0.9 + sin(vUv.x * 9.0 + uT * 0.4) * 1.4);
          float d = abs(vUv.x - 0.5) * 2.0;
          float rim = smoothstep(0.90, 1.0, d);
          float near = smoothstep(0.55, 0.0, abs(vUv.y - 0.42));
          vec3 col = uC * (0.14 + ripple * 0.08 + rim * 0.42 + near * 0.12);
          gl_FragColor = vec4(col, uA * (0.55 + rim * 0.45));
        }`,
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
      side: DoubleSide,
    })
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(-1.8, 0.28, 6.9);
  pool.renderOrder = 5;
  const recPool = part(pool, 0.72, 0.78);
  const copingG = new Group();
  const copMat = inkLine({ color: INK.line, opacity: 0.5, head: 0 });
  const cop = new LineSegments(edgeGeometry(new BoxGeometry(7.6, 0.02, 4.2)), copMat);
  cop.position.set(-1.8, 0.31, 6.9);
  cop.frustumCulled = false;
  copingG.add(cop);
  const recCop = part(copingG, 0.72, 0.78);
  recCop.mat = copMat;
  recPool.pool = pool.material;



  // a light well on the roof, so the roof is not one empty plate
  box({ w: 1.3, h: 1.5, d: 1.3, x: 1.6, y: UY + UH + 0.24 + 0.75, z: -3.2, t0: 0.74, t1: 0.80, motion: "rise", fill: 0.75 });

  // ---- build --------------------------------------------------------------
  parts.forEach((p) => {
    p.baseY = p.obj.position.y;
  });

  function setBuild(v) {
    const t = Math.min(1, Math.max(0, v));
    for (let i = 0; i < parts.length; i += 1) {
      const p = parts[i];
      const k = Math.min(1, Math.max(0, (t - p.t0) / Math.max(0.001, p.t1 - p.t0)));
      p.obj.visible = k > 0.001;
      if (!p.obj.visible) continue;
      if (p.mat) p.mat.uniforms.uReveal.value = k * 1.02;
      const e = easeOut(k);
      if (p.motion === "rise") p.obj.position.y = p.baseY - p.h * (1 - e);
      else if (p.motion === "drop") p.obj.position.y = p.baseY + 6 * (1 - e);
    }
  }

  function setPower(v, time) {
    const p = Math.min(1, Math.max(0, v));
    rooms.forEach((r) => {
      r.mat.uniforms.uPower.value = r.power * (0.35 + 0.65 * p);
      r.mat.uniforms.uTime.value = time;
    });
    if (spillMat) spillMat.uniforms.uA.value = p * 0.34;
    if (recPool.pool) recPool.pool.uniforms.uA.value = 0.22 + p * 0.30;
  }

  function setIdle(time) {
    if (recPool.pool) recPool.pool.uniforms.uT.value = time;
  }

  setBuild(0);
  return { root, setBuild, setPower, setIdle };
}
