import * as THREE from 'three';

const wrap = (v, h) => (((v % h) + h) % h) - h / 2;

export function createParticleField(container, { reduced = false, count = 400 } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.style.cssText = 'width:100%;height:100%;display:block';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
  camera.position.z = 10;

  const H = 24; // vertical wrap height (taller than the screen)
  const pos = new Float32Array(count * 3), col = new Float32Array(count * 3);
  const y0 = new Float32Array(count), speed = new Float32Array(count), par = new Float32Array(count);
  const blue = new THREE.Color(0x2563eb), cyan = new THREE.Color(0x06b6d4);
  for (let i = 0; i < count; i++) {
    const z = -8 + Math.random() * 14;
    pos[i * 3] = (Math.random() - 0.5) * 40;
    pos[i * 3 + 2] = z;
    y0[i] = Math.random() * H;
    speed[i] = 0.05 + Math.random() * 0.15;
    par[i] = 0.002 + ((z + 8) / 14) * 0.003; // nearer particles move more on scroll
    (Math.random() < 0.6 ? cyan : blue).toArray(col, i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const mat = new THREE.PointsMaterial({ size: 0.07, vertexColors: true, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending });
  scene.add(new THREE.Points(geo, mat));

  const mouse = { x: 0, y: 0 }, tgt = { x: 0, y: 0 };
  const onMove = (e) => { tgt.x = (e.clientX / window.innerWidth - 0.5) * 2; tgt.y = (e.clientY / window.innerHeight - 0.5) * 2; };
  if (!reduced) window.addEventListener('pointermove', onMove, { passive: true });

  const render = () => renderer.render(scene, camera);
  const resize = () => {
    const w = window.innerWidth, h = window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix(); render();
  };
  window.addEventListener('resize', resize);

  const clock = new THREE.Clock();
  let raf = 0, disposed = false, scroll = 0;
  const update = (t) => {
    scroll += (window.scrollY - scroll) * 0.08;
    for (let i = 0; i < count; i++) pos[i * 3 + 1] = wrap(y0[i] + t * speed[i] + scroll * par[i], H);
    geo.attributes.position.needsUpdate = true;
    mouse.x += (tgt.x - mouse.x) * 0.04; mouse.y += (tgt.y - mouse.y) * 0.04;
    camera.position.x = mouse.x * 0.6; camera.position.y = -mouse.y * 0.4; camera.lookAt(0, 0, 0);
  };
  const loop = () => {
    if (disposed) return;
    if (!document.hidden) { update(clock.getElapsedTime()); render(); }
    raf = requestAnimationFrame(loop);
  };
  const lightSet = [new THREE.Color(0x2f6bff), new THREE.Color(0xffd60a), new THREE.Color(0xe0a100)];
  const applyTheme = () => {
    if (disposed) return;
    const L = document.documentElement.getAttribute('data-theme') === 'light';
    mat.blending = L ? THREE.NormalBlending : THREE.AdditiveBlending;
    mat.opacity = L ? 0.9 : 0.55;
    mat.size = L ? 0.09 : 0.07;
    mat.needsUpdate = true;
    for (let i = 0; i < count; i++) (L ? lightSet[i % 3] : (i % 5 < 3 ? cyan : blue)).toArray(col, i * 3);
    geo.attributes.color.needsUpdate = true;
    render();
  };
  const mo = new MutationObserver(applyTheme);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  applyTheme();
  
  resize();
  if (reduced) { update(0); render(); } else loop();

  return {
    dispose() {
      disposed = true; cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize); window.removeEventListener('pointermove', onMove);
      geo.dispose(); mat.dispose(); renderer.dispose(); renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}