import * as THREE from 'three';

export const SHAPE_NAMES = ['Floating browser window', 'Exploded layers', 'Code bracket core', 'Responsive devices', 'Scan-line wireframe page'];
const COUNTS = { desktop: 600, tablet: 260, mobile: 110 };
const C = { surf: 0x111827, line: 0x1e293b, blue: 0x2563eb, cyan: 0x06b6d4, ink: 0xf8fafc, muted: 0x94a3b8 };
const SPIN = 0.5, MORPH = 0.5; // seconds: 360° spin, then disassemble/assemble

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const easeIO = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);

/* ---------- building blocks ---------- */
const mat = (color, opacity, additive = false) =>
  new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending });

function box(w, h, d, { fill = C.surf, fillOp = 0.7, edge = C.cyan, edgeOp = 0.9 } = {}) {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(w, h, d);
  if (fillOp > 0) g.add(new THREE.Mesh(geo, mat(fill, fillOp)));
  g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), new THREE.LineBasicMaterial({ color: edge, transparent: true, opacity: edgeOp })));
  return g;
}

const STYLE = {
  bar: { fill: C.line, fillOp: 0.9, edge: C.cyan, edgeOp: 0.25 },
  hero: { fill: C.blue, fillOp: 0.55, edge: C.cyan, edgeOp: 0.9 },
  card: { fill: C.surf, fillOp: 0.2, edge: C.cyan, edgeOp: 0.8 },
  text: { fill: C.muted, fillOp: 0.45, edge: C.cyan, edgeOp: 0 },
  btn: { fill: C.cyan, fillOp: 0.6, edge: C.cyan, edgeOp: 1 },
};

// A wireframe screen with layout blocks: blocks = [x, y, w, h, style]
function screen(w, h, blocks, edge = C.cyan) {
  const g = new THREE.Group();
  g.add(box(w, h, 0.06, { edge, fillOp: 0.8 }));
  blocks.forEach(([x, y, bw, bh, k]) => {
    const b = box(bw, bh, k === 'hero' ? 0.1 : 0.05, STYLE[k]);
    b.position.set(x, y, k === 'hero' ? 0.09 : 0.06);
    b.userData.y = y;
    g.add(b);
  });
  return g;
}

// Glowing tube segment between two points
function seg(a, b, r, color, opacity, additive) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, dir.length(), 12, 1), mat(color, opacity, additive));
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return m;
}
function bracket(points) {
  const g = new THREE.Group();
  const v = points.map(([x, y]) => new THREE.Vector3(x, y, 0));
  for (let i = 0; i < v.length - 1; i++) { g.add(seg(v[i], v[i + 1], 0.07, C.cyan, 1)); g.add(seg(v[i], v[i + 1], 0.2, C.blue, 0.22, true)); }
  v.forEach((p) => {
    const j = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), mat(C.cyan, 1)); j.position.copy(p); g.add(j);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 12), mat(C.blue, 0.22, true)); h.position.copy(p); g.add(h);
  });
  return g;
}

/* ---------- shape system (each shape = parts that assemble / disassemble) ---------- */
function register(s, obj, offset) {
  obj.userData.base = obj.position.clone();
  obj.userData.off = offset || new THREE.Vector3().randomDirection().multiplyScalar(1.4 + Math.random() * 1.2);
  obj.userData.mats = [];
  obj.traverse((o) => {
    if (o.material) {
      o.material.transparent = true;
      if (o.material.userData.orig === undefined) o.material.userData.orig = o.material.opacity;
      o.material.userData.base = o.material.userData.orig;
      obj.userData.mats.push(o.material);
    }
  });
  s.parts.push(obj);
}
const regAll = (s, g) => [...g.children].forEach((c) => register(s, c));

function applyShape(s) {
  s.group.visible = s.progress > 0.002;
  if (!s.group.visible) return;
  const n = s.parts.length;
  s.parts.forEach((p, i) => {
    const l = clamp((s.progress - (i / n) * 0.5) / 0.5, 0, 1);
    const e = 1 - Math.pow(1 - l, 3);
    p.position.copy(p.userData.base).addScaledVector(p.userData.off, 1 - e);
    p.scale.setScalar(0.3 + 0.7 * e);
    p.userData.mats.forEach((m) => { m.opacity = m.userData.base * l; });
  });
}

function makeShape(build) {
  const s = { group: new THREE.Group(), parts: [], progress: 0, tick: null };
  build(s);
  s.group.visible = false;
  return s;
}

/* 1. Floating browser window */
const browser = () => makeShape((s) => {
  const win = screen(3, 2.1, [
    [0, 0.88, 2.9, 0.22, 'bar'], [0, 0.55, 2.6, 0.14, 'bar'], [0, 0.05, 2.6, 0.7, 'hero'],
    [-0.9, -0.65, 0.8, 0.55, 'card'], [0, -0.65, 0.8, 0.55, 'card'], [0.9, -0.65, 0.8, 0.55, 'card'],
  ]);
  [C.blue, C.cyan, C.muted].forEach((c, i) => { const d = new THREE.Mesh(new THREE.CircleGeometry(0.04, 16), mat(c, 1)); d.position.set(-1.35 + i * 0.12, 0.88, 0.1); win.add(d); });
  s.group.add(win); regAll(s, win);
  s.group.rotation.set(0.1, -0.25, 0);
});

/* 2. Exploded layers */
const layers = () => makeShape((s) => {
  const dash = [];
  [[-1.3, -0.85], [1.3, -0.85], [-1.3, 0.85], [1.3, 0.85]].forEach(([x, z]) => dash.push(new THREE.Vector3(x, -0.9, z), new THREE.Vector3(x, 0.9, z)));
  const dl = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(dash), new THREE.LineDashedMaterial({ color: C.cyan, dashSize: 0.08, gapSize: 0.08, transparent: true, opacity: 0.35 }));
  dl.computeLineDistances();
  s.group.add(dl); register(s, dl, new THREE.Vector3());
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Group();
    g.add(box(2.6, 0.04, 1.7, { fill: [C.line, C.surf, C.blue, C.cyan][i], fillOp: [0.55, 0.35, 0.3, 0.25][i], edge: i < 2 ? C.blue : C.cyan, edgeOp: 0.9 }));
    const add = (x, z, w, d, k) => { const b = box(w, 0.03, d, STYLE[k]); b.position.set(x, 0.04, z); g.add(b); };
    if (i === 1) { [-0.85, 0, 0.85].forEach((x) => add(x, 0.35, 0.7, 0.5, 'card')); add(0, -0.5, 2.3, 0.3, 'bar'); }
    if (i === 2) { add(0, -0.3, 2.2, 0.7, 'hero'); add(-0.5, 0.5, 1.2, 0.12, 'text'); add(0.2, 0.7, 1.6, 0.12, 'text'); }
    if (i === 3) { add(-0.7, 0.4, 0.6, 0.25, 'btn'); add(0.1, 0.4, 0.6, 0.25, 'card'); add(0.9, -0.3, 0.3, 0.3, 'btn'); }
    g.position.y = -0.9 + i * 0.6; g.userData.li = i;
    s.group.add(g); register(s, g, new THREE.Vector3(0, -g.position.y, 0)); // starts collapsed, then explodes apart
  }
  s.tick = (t) => s.parts.forEach((p) => { if (p.userData.li !== undefined) p.userData.base.y = -0.9 + p.userData.li * 0.6 + Math.sin(t * 1.2 + p.userData.li) * 0.05; });
  s.group.rotation.set(0.5, -0.5, 0);
});

/* 3. Code bracket core */
const brackets = () => makeShape((s) => {
  const l = bracket([[-0.7, 0.8], [-1.5, 0], [-0.7, -0.8]]);
  const r = bracket([[0.7, 0.8], [1.5, 0], [0.7, -0.8]]);
  const sl = bracket([[0.3, 1.0], [-0.3, -1.0]]);
  const ringG = new THREE.Group(); const spinner = new THREE.Group(); ringG.add(spinner);
  spinner.add(new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.008, 8, 96), mat(C.blue, 0.5)));
  [0, 2.1, 4.2].forEach((a) => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 10), mat(C.cyan, 1)); d.position.set(Math.cos(a) * 2.1, Math.sin(a) * 2.1, 0); spinner.add(d); });
  ringG.rotation.set(1.25, 0.3, 0);
  [[l, new THREE.Vector3(-2.2, 0, 0)], [r, new THREE.Vector3(2.2, 0, 0)], [sl, new THREE.Vector3(0, 2.2, 0)], [ringG]].forEach(([o, off]) => { s.group.add(o); register(s, o, off); });
  s.tick = (t) => { spinner.rotation.z = t * 0.4; };
});

/* 4. Responsive devices */
const devices = () => makeShape((s) => {
  const mon = screen(2.2, 1.4, [[0, 0.55, 2.1, 0.18, 'bar'], [0, 0.05, 2.0, 0.5, 'hero'], [-0.7, -0.45, 0.6, 0.4, 'card'], [0, -0.45, 0.6, 0.4, 'card'], [0.7, -0.45, 0.6, 0.4, 'card']]);
  mon.position.set(-0.65, 0.25, 0);
  const tab = screen(1.0, 1.3, [[0, 0.5, 0.9, 0.14, 'bar'], [0, 0.1, 0.9, 0.5, 'hero'], [0, -0.4, 0.9, 0.4, 'card']], C.blue);
  tab.position.set(0.85, -0.1, 0.4); tab.rotation.y = -0.25;
  const ph = screen(0.55, 1.05, [[0, 0.4, 0.45, 0.12, 'bar'], [0, 0.1, 0.45, 0.4, 'hero'], [0, -0.35, 0.45, 0.3, 'card']]);
  ph.position.set(1.55, -0.3, 0.8); ph.rotation.y = -0.4;
  const stand = box(0.1, 0.35, 0.05, { fillOp: 0.5 }); stand.position.set(-0.65, -0.62, 0);
  const foot = box(0.7, 0.04, 0.3, { fillOp: 0.5 }); foot.position.set(-0.65, -0.82, 0);
  [mon, tab, ph].forEach((d) => { s.group.add(d); regAll(s, d); });
  [stand, foot].forEach((o) => { s.group.add(o); register(s, o); });
  s.group.rotation.set(0.05, -0.2, 0);
});

/* 5. Scan-line wireframe page */
const scanPage = () => makeShape((s) => {
  const pg = screen(2.1, 2.7, [
    [0, 1.1, 1.9, 0.2, 'bar'], [0, 0.55, 1.9, 0.7, 'hero'],
    [-0.65, -0.2, 0.55, 0.6, 'card'], [0, -0.2, 0.55, 0.6, 'card'], [0.65, -0.2, 0.55, 0.6, 'card'],
    [0, -0.85, 1.9, 0.1, 'text'], [0, -1.05, 1.5, 0.1, 'text'], [0, -1.25, 1.7, 0.1, 'text'],
  ]);
  s.group.add(pg); regAll(s, pg);
  const line = box(2.4, 0.03, 0.04, { fill: C.cyan, fillOp: 1, edge: C.ink, edgeOp: 1 }); line.position.set(0, -1.45, 0.16);
  const band = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.6), new THREE.MeshBasicMaterial({ color: C.cyan, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }));
  band.position.set(0, -1.75, 0.15);
  [line, band].forEach((o) => { s.group.add(o); register(s, o, new THREE.Vector3(0, 0, 0)); });
  s.tick = (t) => {
    const y = -1.45 + ((t * 0.45) % 1) * 2.9;
    line.userData.base.y = y; band.userData.base.y = y - 0.3;
    s.parts.forEach((p) => {
      if (p.userData.y === undefined) return;
      const target = y > p.userData.y ? 1 : 0.2; // blocks light up once the scan passes them
      p.userData.mats.forEach((m) => { m.userData.base += (m.userData.orig * target - m.userData.base) * 0.15; });
    });
  };
  s.group.rotation.set(0.05, -0.25, 0);
});

/* ---------- scene ---------- */
export function createCoreScene(container, { reduced = false, tier = 'desktop', interactionEl, viewScale = 1, onShapeChange } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: tier === 'desktop', alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, tier === 'mobile' ? 1.5 : 2));
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.style.touchAction = 'pan-y';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 50);
  camera.position.z = 6.6;
  camera.zoom = 1 / viewScale;
  const hit = interactionEl || container;

  const holder = new THREE.Group(); holder.scale.setScalar(0.95); scene.add(holder);
  const shapes = [browser(), layers(), brackets(), devices(), scanPage()];
  shapes.forEach((s) => holder.add(s.group));
  shapes[0].progress = 1;
  let cur = 0, nextIdx = 1, state = 'idle', anim = 0, spin = 0;

  // orbiting particles (per-particle colors so light mode can show three colors)
  const n = COUNTS[tier];
  const orbit = Array.from({ length: n }, () => ({ r: 2.5 + Math.random() * 1.4, a: Math.random() * Math.PI * 2, s: (0.08 + Math.random() * 0.2) * (Math.random() < 0.5 ? 1 : -1), y: (Math.random() - 0.5) * 3 }));
  const pPos = new Float32Array(n * 3), pCol = new Float32Array(n * 3);
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  const pSize = tier === 'mobile' ? 0.05 : 0.04;
  const pMat = new THREE.PointsMaterial({ color: 0xffffff, vertexColors: true, size: pSize, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending });
  pMat.userData.skip = true;
  scene.add(new THREE.Points(pGeo, pMat));

  // particle burst at the moment the next object forms
  const B = tier === 'mobile' ? 50 : 110;
  const bPos = new Float32Array(B * 3), bVel = new Float32Array(B * 3), bCol = new Float32Array(B * 3);
  const bGeo = new THREE.BufferGeometry();
  bGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3));
  bGeo.setAttribute('color', new THREE.BufferAttribute(bCol, 3));
  const bMat = new THREE.PointsMaterial({ color: 0xffffff, vertexColors: true, size: 0.07, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  bMat.userData.skip = true;
  scene.add(new THREE.Points(bGeo, bMat));
  let pulse = 0;
  const burst = () => {
    pulse = 1;
    for (let i = 0; i < B; i++) { const v = new THREE.Vector3().randomDirection().multiplyScalar(0.6 + Math.random() * 1.4); bPos.set([0, 0, 0], i * 3); bVel.set([v.x, v.y, v.z], i * 3); }
  };

  const next = () => {
    if (state !== 'idle') return; // ignore clicks while animating
    nextIdx = (cur + 1) % shapes.length;
    onShapeChange?.(SHAPE_NAMES[nextIdx]);
    if (reduced) { shapes[cur].progress = 0; cur = nextIdx; shapes[cur].progress = 1; shapes.forEach((s) => { s.tick?.(0); applyShape(s); }); render(); return; }
    state = 'spin'; anim = 0;
  };

  const mouse = { x: 0, y: 0 }, tgt = { x: 0, y: 0 };
  const onMove = (e) => { const r = hit.getBoundingClientRect(); tgt.x = ((e.clientX - r.left) / r.width - 0.5) * 2; tgt.y = ((e.clientY - r.top) / r.height - 0.5) * 2; };
  const onLeave = () => { tgt.x = 0; tgt.y = 0; };
  if (!reduced) hit.addEventListener('pointermove', onMove);
  hit.addEventListener('pointerleave', onLeave);
  hit.addEventListener('click', next);

  function render() { renderer.render(scene, camera); }
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container; if (!w || !h) return;
    renderer.setSize(w, h, false); renderer.domElement.style.cssText += 'width:100%;height:100%;display:block';
    camera.aspect = w / h; camera.updateProjectionMatrix(); render();
  };
  const ro = new ResizeObserver(resize); ro.observe(container);

  const clock = new THREE.Clock();
  let raf = 0, visible = true, disposed = false;

  function update(dt, t) {
    mouse.x += (tgt.x - mouse.x) * 0.06; mouse.y += (tgt.y - mouse.y) * 0.06;
    scene.rotation.y = mouse.x * 0.3; scene.rotation.x = mouse.y * 0.2;

    if (state === 'spin') {
      anim += dt; const p = Math.min(anim / SPIN, 1); spin = easeIO(p) * Math.PI * 2;
      if (p >= 1) { state = 'morph'; anim = 0; spin = 0; burst(); }
    } else if (state === 'morph') {
      anim += dt; const m = Math.min(anim / MORPH, 1);
      shapes[cur].progress = 1 - clamp(m / 0.4, 0, 1);       // current object comes apart
      shapes[nextIdx].progress = clamp((m - 0.3) / 0.7, 0, 1); // next object builds in
      if (m >= 1) { cur = nextIdx; state = 'idle'; }
    }

    holder.rotation.y = (reduced ? 0 : Math.sin(t * 0.6) * 0.25) + spin;
    holder.rotation.x = reduced ? 0 : Math.sin(t * 0.45) * 0.06;
    holder.position.y = reduced ? 0 : Math.sin(t * 0.9) * 0.06;
    shapes.forEach((s) => { if (s.progress > 0.002) { s.tick?.(t); applyShape(s); } else s.group.visible = false; });

    for (let i = 0; i < n; i++) {
      const o = orbit[i]; if (!reduced) o.a += o.s * dt;
      pPos[i * 3] = Math.cos(o.a) * o.r; pPos[i * 3 + 1] = o.y + Math.sin(o.a * 2) * 0.15; pPos[i * 3 + 2] = Math.sin(o.a) * o.r;
    }
    pGeo.attributes.position.needsUpdate = true;
    if (pulse > 0) {
      pulse = Math.max(0, pulse - dt * 1.1); bMat.opacity = pulse;
      for (let i = 0; i < B * 3; i++) bPos[i] += bVel[i] * dt * 2;
      bGeo.attributes.position.needsUpdate = true;
    } else bMat.opacity = 0;
  }
  function loop() {
    if (disposed) return;
    if (visible && !document.hidden) { update(Math.min(clock.getDelta(), 0.05), clock.elapsedTime); render(); } else clock.getDelta();
    raf = requestAnimationFrame(loop);
  }
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
  io.observe(container);

  // ---- light mode recolor: yellow shapes, and three-color particles (neon blue, canary, gold) ----
  const LIGHT_SET = [0x2f6bff, 0xffd60a, 0xe0a100].map((h) => new THREE.Color(h));
  const cyanC = new THREE.Color(C.cyan), inkC = new THREE.Color(C.ink);
  const paint = (arr, count, L, dark) => { for (let i = 0; i < count; i++) (L ? LIGHT_SET[i % 3] : dark).toArray(arr, i * 3); };
  const lightColor = (o, d) => {
    if (o.isLine) return 0x0b1220;                          // wireframe edges: ink outline
    const g = o.geometry?.type;
    if (g === 'TorusGeometry') return 0xc99a00;             // orbit ring: gold
    if (g === 'CylinderGeometry' || g === 'SphereGeometry') return d === C.blue ? 0xffe600 : 0x0b1220;
    return { [C.cyan]: 0xffd60a, [C.blue]: 0xffe600, [C.surf]: 0xffffff, [C.line]: 0x64748b, [C.muted]: 0x64748b, [C.ink]: 0xffe600 }[d] ?? d;
  };
  const recolor = () => {
    if (disposed) return;
    const L = document.documentElement.getAttribute('data-theme') === 'light';
    scene.traverse((o) => {
      (o.material ? [].concat(o.material) : []).forEach((m) => {
        if (!m.color || m.userData.skip) return;
        if (m.userData.dark === undefined) { m.userData.dark = m.color.getHex(); m.userData.add = m.blending === THREE.AdditiveBlending; }
        const d = m.userData.dark;
        m.color.setHex(L ? lightColor(o, d) : d);
        if (m.userData.add) m.blending = L ? THREE.NormalBlending : THREE.AdditiveBlending;
        m.needsUpdate = true;
      });
    });
    paint(pCol, n, L, cyanC); paint(bCol, B, L, inkC);
    pGeo.attributes.color.needsUpdate = true; bGeo.attributes.color.needsUpdate = true;
    pMat.blending = bMat.blending = L ? THREE.NormalBlending : THREE.AdditiveBlending;
    pMat.opacity = L ? 0.95 : 0.8;
    pMat.size = L ? pSize * 1.6 : pSize;
    pMat.needsUpdate = true; bMat.needsUpdate = true;
    if (reduced || !visible) render();
  };
  const mo = new MutationObserver(recolor);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  recolor();
  resize();
  if (reduced) { update(0, 0); render(); } else loop();

  return {
    next,
    dispose() {
      mo.disconnect();
      disposed = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      hit.removeEventListener('pointermove', onMove); hit.removeEventListener('pointerleave', onLeave); hit.removeEventListener('click', next);
      scene.traverse((o) => { o.geometry?.dispose(); const m = o.material; if (m) (Array.isArray(m) ? m : [m]).forEach((x) => x.dispose()); });
      renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
    },
  };
}