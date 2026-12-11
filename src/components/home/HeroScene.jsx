import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** Lightweight 3D hero: one capsule, one medical cross and a few soft orbs. */
export default function HeroScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return; // no WebGL: the CSS orb behind the canvas remains
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 9);
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(3, 5, 6);
    scene.add(key, new THREE.AmbientLight(0xffffff, 0.35));

    const glossy = (color, extra = {}) =>
      new THREE.MeshPhysicalMaterial({ color, roughness: 0.22, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.12, ...extra });

    const root = new THREE.Group();
    root.scale.setScalar(0.8);
    root.position.y = -0.1;
    scene.add(root);

    // Capsule
    const capsule = new THREE.Group();
    const r = 0.62, half = 0.85;
    const mkHalf = (color, dir) => {
      const g = new THREE.Group();
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, half, 48, 1, true), glossy(color));
      cyl.position.y = (dir * half) / 2;
      const cap = new THREE.Mesh(
        new THREE.SphereGeometry(r, 48, 24, 0, Math.PI * 2, dir > 0 ? 0 : Math.PI / 2, Math.PI / 2),
        glossy(color)
      );
      cap.position.y = dir * half;
      g.add(cyl, cap);
      return g;
    };
    const seam = new THREE.Mesh(new THREE.TorusGeometry(r + 0.004, 0.025, 12, 64), glossy(0x0f5a3c));
    seam.rotation.x = Math.PI / 2;
    capsule.add(mkHalf(0x199e58, 1), mkHalf(0xffffff, -1), seam);
    capsule.position.set(-0.55, 0.15, 0);
    capsule.rotation.set(0.3, 0, -0.75);
    root.add(capsule);

    // Medical cross
    const cross = new THREE.Group();
    const crossMat = glossy(0x34c27a, { roughness: 0.3 });
    cross.add(
      new THREE.Mesh(new RoundedBoxGeometry(0.5, 1.5, 0.42, 6, 0.14), crossMat),
      new THREE.Mesh(new RoundedBoxGeometry(1.5, 0.5, 0.42, 6, 0.14), crossMat)
    );
    cross.position.set(1.55, 1.25, -0.6);
    cross.rotation.set(0.25, -0.45, 0.12);
    cross.scale.setScalar(0.85);
    root.add(cross);

    // Orbs
    const orbs = [
      { p: [1.7, -1.35, 0.4], s: 0.34, c: 0xffffff },
      { p: [-1.95, -1.4, -0.5], s: 0.24, c: 0x2bb3a8 },
      { p: [-1.6, 1.75, -1], s: 0.18, c: 0x199e58 },
      { p: [0.4, -2.0, -1.2], s: 0.14, c: 0xf6b94a },
    ].map(o => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(o.s, 32, 32), glossy(o.c));
      m.position.set(...o.p);
      m.userData.base = o.p[1];
      root.add(m);
      return m;
    });

    // Soft contact shadow
    const sc = document.createElement("canvas");
    sc.width = sc.height = 128;
    const g2 = sc.getContext("2d");
    const grd = g2.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, "rgba(6,40,29,0.28)");
    grd.addColorStop(1, "rgba(6,40,29,0)");
    g2.fillStyle = grd;
    g2.fillRect(0, 0, 128, 128);
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.6, 1.1),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sc), transparent: true, depthWrite: false })
    );
    shadow.position.set(-0.4, -2.35, -0.5);
    shadow.rotation.x = -Math.PI / 2.4;
    scene.add(shadow);

    // Sizing
    const resize = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    // Pointer parallax
    const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    const onMove = e => {
      target.x = e.clientX / window.innerWidth - 0.5;
      target.y = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Pause when off-screen
    let visible = true;
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(canvas);

    const clock = new THREE.Clock();
    let raf;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!visible) return;
      const t = reduceMotion ? 0 : clock.getElapsedTime();
      cur.x += (target.x - cur.x) * 0.05;
      cur.y += (target.y - cur.y) * 0.05;
      root.rotation.y = cur.x * 0.45;
      root.rotation.x = cur.y * 0.3;
      capsule.position.y = 0.15 + Math.sin(t * 0.9) * 0.12;
      capsule.rotation.y = t * 0.35;
      cross.position.y = 1.25 + Math.sin(t * 0.8 + 1.2) * 0.1;
      cross.rotation.y = -0.45 + Math.sin(t * 0.5) * 0.25;
      orbs.forEach((o, i) => (o.position.y = o.userData.base + Math.sin(t * 1.1 + i * 1.7) * 0.08));
      shadow.material.opacity = 0.85 - Math.sin(t * 0.9) * 0.12;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      ro.disconnect();
      io.disconnect();
      scene.traverse(obj => {
        if (obj.isMesh) {
          obj.geometry.dispose();
          obj.material.map?.dispose();
          obj.material.dispose();
        }
      });
      envRT.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />;
}
