// Dev-only experiment (open the dev server with ?v=3d): the hero E as a
// three.js extrusion. White frame and stub, orange wave ribbon rebuilt every
// frame from the same formula as the SVG (wave.ts), breathing at 0.5 Hz. The
// pointer tilts the E so the depth reads. Loaded lazily by HeroScope.tsx and
// never on the production site.
import {
  AmbientLight,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  Shape,
  WebGLRenderer,
} from "three";
import { ARM, E_WIDTH, LOGO_POSE, yAt, type WaveState } from "./wave";

const DEPTH = 12;

function frameShape(): Shape {
  // M0 0H104V16H22A6 6 0 0 0 16 22V78A6 6 0 0 0 22 84H104V100H0Z, y flipped (three.js is y up).
  const s = new Shape();
  s.moveTo(0, 0);
  s.lineTo(104, 0);
  s.lineTo(104, -16);
  s.lineTo(22, -16);
  s.quadraticCurveTo(16, -16, 16, -22);
  s.lineTo(16, -78);
  s.quadraticCurveTo(16, -84, 22, -84);
  s.lineTo(104, -84);
  s.lineTo(104, -100);
  s.lineTo(0, -100);
  s.closePath();
  return s;
}

function rectShape(x0: number, y0: number, x1: number, y1: number): Shape {
  const s = new Shape();
  s.moveTo(x0, -y0);
  s.lineTo(x1, -y0);
  s.lineTo(x1, -y1);
  s.lineTo(x0, -y1);
  s.closePath();
  return s;
}

/** Ribbon outline: the centre line offset by ±sw/2 along its normal. */
function ribbonShape(state: WaveState, steps = 80): Shape {
  const top: [number, number][] = [];
  const bottom: [number, number][] = [];
  const h = ARM.sw / 2;
  for (let i = 0; i <= steps; i++) {
    const x = state.xa + ((state.xb - state.xa) * i) / steps;
    const y = yAt(x, state);
    const dy = (yAt(x + 0.05, state) - yAt(x - 0.05, state)) / 0.1;
    const len = Math.hypot(1, dy);
    const nx = -dy / len;
    const ny = 1 / len;
    // The ends stay vertical so the terminal is flush with the bar tips.
    const end = i === 0 || i === steps;
    top.push([end ? x : x - nx * h, -(y - (end ? h : ny * h))]);
    bottom.push([end ? x : x + nx * h, -(y + (end ? h : ny * h))]);
  }
  const s = new Shape();
  s.moveTo(top[0][0], top[0][1]);
  for (const [x, y] of top.slice(1)) s.lineTo(x, y);
  for (const [x, y] of bottom.reverse()) s.lineTo(x, y);
  s.closePath();
  return s;
}

export function startHero3d(root: HTMLElement): (() => void) | null {
  const canvas = document.createElement("canvas");
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: false });
  } catch {
    return null;
  }
  const svg = root.querySelector("svg")!;
  const box = svg.getBoundingClientRect();
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText = "display:block;width:100%;border-radius:8px;cursor:grab;touch-action:pan-y";
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.setSize(box.width, box.height, false);
  canvas.style.aspectRatio = `${box.width} / ${box.height}`;

  const scene = new Scene();
  scene.background = new Color("#111315");
  const camera = new PerspectiveCamera(30, box.width / box.height, 10, 2000);
  camera.position.set(0, 0, 330);

  scene.add(new AmbientLight(0xffffff, 1.6));
  const sun = new DirectionalLight(0xffffff, 2.2);
  sun.position.set(-120, 160, 260);
  scene.add(sun);

  const group = new Group();
  group.position.set(-E_WIDTH / 2, 50, -DEPTH / 2);
  const tilt = new Group();
  tilt.add(group);
  scene.add(tilt);

  const white = new MeshStandardMaterial({ color: "#ffffff", roughness: 0.9, metalness: 0 });
  const opts = { depth: DEPTH, bevelEnabled: false, curveSegments: 6 };
  group.add(new Mesh(new ExtrudeGeometry(frameShape(), opts), white));
  group.add(new Mesh(new ExtrudeGeometry(rectShape(8, ARM.cy - ARM.sw / 2, ARM.x0 + 0.5, ARM.cy + ARM.sw / 2), opts), white));

  const orange = new MeshBasicMaterial({ color: "#ff4b1f" });
  const ribbon = new Mesh(new ExtrudeGeometry(ribbonShape(LOGO_POSE), opts), orange);
  ribbon.position.z = 0.2;
  group.add(ribbon);

  svg.replaceWith(canvas);

  let pointerX = 0;
  let pointerY = 0;
  let tiltX = 0;
  let tiltY = 0;
  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointerX = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointerY = ((e.clientY - r.top) / r.height) * 2 - 1;
  };
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", () => (pointerX = pointerY = 0));

  let raf = 0;
  let running = false;
  const start = performance.now();
  const frame = (now: number) => {
    const t = (now - start) / 1000;
    tiltX += (pointerY * 0.35 - tiltX) * 0.08;
    tiltY += (pointerX * 0.55 + Math.sin(t * 0.4) * 0.12 - tiltY) * 0.08;
    tilt.rotation.set(tiltX, tiltY, 0);
    const state = { ...LOGO_POSE, amp: ARM.A + 1.2 * Math.sin(2 * Math.PI * 0.5 * t) };
    ribbon.geometry.dispose();
    ribbon.geometry = new ExtrudeGeometry(ribbonShape(state), opts);
    renderer.render(scene, camera);
    if (running) raf = requestAnimationFrame(frame);
  };
  const play = () => {
    if (running) return;
    running = true;
    raf = requestAnimationFrame(frame);
  };
  const pause = () => {
    running = false;
    cancelAnimationFrame(raf);
  };
  const io = new IntersectionObserver(([entry]) => (entry.isIntersecting && !document.hidden ? play() : pause()));
  io.observe(canvas);
  const onResize = () => {
    const r = canvas.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
  };
  addEventListener("resize", onResize);
  play();

  return () => {
    pause();
    io.disconnect();
    removeEventListener("resize", onResize);
    renderer.dispose();
  };
}
