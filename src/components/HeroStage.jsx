import { useEffect, useRef, useState } from "react";

// The stage holds the canvas, the two labels that sit on the object, and the poster
// that shows until the first frame is drawn. three is pulled in as its own chunk
// after the page is interactive, so the hero copy paints first.

function canUseWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch (e) {
    return false;
  }
}

export default function HeroStage({ sectionRef, dark, mirror, poster, name, price }) {
  const hostRef = useRef(null);
  const canvasRef = useRef(null);
  const nameRef = useRef(null);
  const priceRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const sceneRef = useRef(null);
  const rebuiltRef = useRef(false);
  const lookRef = useRef({ dark, mirror });

  lookRef.current.dark = dark;
  lookRef.current.mirror = mirror;

  useEffect(() => {
    if (!canUseWebGL()) return undefined;
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return undefined;

    let scene = null;
    let frame = 0;
    let live = false;
    let killed = false;
    let observer = null;
    let resizeObserver = null;
    let last = 0;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let goal = 0;
    let current = 0;
    const rebuilt = rebuiltRef;
    let frozen = false;

    let frames = 0;
    // A theme flip rebuilds the scene; it picks up the scroll it is already at
    // instead of replaying the arrival.
    const resumed = rebuilt.current;
    rebuilt.current = true;
    const placeLabels = () => {
      if (!scene) return;
      const built = scene.getBuild();
      // The name sits on the roof, projected from the scene. The price chip is set
      // in the corner instead: projected from the model it kept landing on the
      // headline, and a label you have to hunt for is worse than one in a corner.
      if (nameRef.current) {
        const at = scene.project("name");
        nameRef.current.style.opacity = at.visible && built > 0.42 ? "1" : "0";
        nameRef.current.style.transform = `translate3d(${Math.round(at.x)}px, ${Math.round(at.y)}px, 0) translate(-50%, -50%)`;
      }
      if (priceRef.current) {
        priceRef.current.style.opacity = built > 0.4 ? "1" : "0";
      }
      // The copy drifts a little against the camera, so the words and the model share
      // one movement instead of sitting in two layers.
      frames += 1;
      if (frames % 3 === 0) {
        const shell = host.closest(".hero__sticky");
        if (shell) shell.style.setProperty("--cam-x", (scene.getAzimuth() * -18).toFixed(1) + "px");
      }
    };

    const readScroll = () => {
      const el = sectionRef && sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const p = span > 40 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      goal = p;
    };

    const tick = (now) => {
      if (!live) return;
      const t = now / 1000;
      const dt = last ? Math.min(t - last, 0.05) : 0.016;
      last = t;
      // Read the scroll every frame. A missed scroll event used to leave the scene
      // stuck at whatever it last heard.
      if (!frozen) readScroll();
      current += (goal - current) * Math.min(1, dt * 7);
      scene.setProgress(current);
      scene.render(dt);
      placeLabels();
      frame = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (live || !scene) return;
      live = true;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      live = false;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const onResize = () => {
      if (!scene || !host) return;
      scene.setSize(host.clientWidth, host.clientHeight);
      if (!live) {
        scene.setProgress(reduce ? 0.9 : current);
        scene.render(0.016);
        placeLabels();
      }
    };

    const boot = async () => {
      const [mod, site] = await Promise.all([
        import("../three/lightScene.js"),
        import("../sites/ufuq.js"),
      ]);
      if (killed) return;
      // The palette is read once, when the scene is built, so a theme change rebuilds
      // the scene on the site's dark palette rather than tinting the light one.
      scene = mod.createLightScene(canvas, dark ? site.ufuqSiteDark : site.ufuqSite);
      sceneRef.current = scene;
      // Temporary hook so a capture can sit at an exact progress value.
      const capture = new URLSearchParams(window.location.search).has("cap");
      window.__heroSetProgress = (v, introSecs, clockSecs) => {
        frozen = true;
        goal = v;
        current = v;
        if (introSecs != null && scene && scene.setForcedIntro) scene.setForcedIntro(introSecs);
        if (clockSecs != null && scene && scene.setForcedClock) scene.setForcedClock(clockSecs);
        // In capture mode the loop is off, so the frame is drawn here: one render per
        // screenshot, with no requestAnimationFrame wait in between.
        if (capture && scene) {
          scene.setProgress(v);
          scene.render(0.016);
          placeLabels();
        }
      };
      // A capture can also arrive with ?p=0.45 in the URL, which is what the
      // headless screenshot uses: no scripting needed, the frame is deterministic.
      const qp = new URLSearchParams(window.location.search).get("p");
      if (qp !== null && qp !== "" && !Number.isNaN(Number(qp))) {
        frozen = true;
        goal = Number(qp);
        current = Number(qp);
      }
      scene.setSize(host.clientWidth, host.clientHeight);
      if (reduce || resumed) scene.skipIntro();
      readScroll();
      current = reduce ? 0.9 : resumed ? goal : 0;
      goal = current;
      scene.setProgress(current);
      scene.render(0.016);
      placeLabels();
      setReady(true);
      setEnabled(true);

      if (reduce) return;
      if (capture) return;

      window.addEventListener("scroll", readScroll, { passive: true });
      window.addEventListener("resize", onResize);

      resizeObserver = new ResizeObserver(onResize);
      resizeObserver.observe(host);

      observer = new IntersectionObserver(
        (entries) => {
          const seen = entries.some((e) => e.isIntersecting);
          if (seen && !document.hidden) startLoop();
          else stopLoop();
        },
        { rootMargin: "300px" }
      );
      observer.observe(host);

      const onHidden = () => {
        if (document.hidden) stopLoop();
        else startLoop();
      };
      document.addEventListener("visibilitychange", onHidden);
      host.__onHidden = onHidden;
    };

    boot();

    return () => {
      killed = true;
      stopLoop();
      if (observer) observer.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", onResize);
      if (host.__onHidden) document.removeEventListener("visibilitychange", host.__onHidden);
      sceneRef.current = null;
      if (scene) scene.dispose();
    };
    // Rebuilt when the theme flips; direction changes are pushed in below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dark]);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    scene.setTheme(dark);
    scene.setMirror(mirror);
  }, [dark, mirror, enabled]);

  return (
    <div className="stage" ref={hostRef} aria-hidden="true">
      <div className="stage__poster">
        <img src={poster} alt="" />
      </div>
      <canvas className={"stage__canvas" + (ready ? " is-ready" : "")} ref={canvasRef} />
      <div className="stage__labels">
        <span className="stage__chip stage__chip--name" ref={nameRef}>
          {name}
        </span>
        <span className="stage__chip stage__chip--price" ref={priceRef}>
          {price}
        </span>
      </div>
    </div>
  );
}
