import { useEffect, useRef, useState } from 'react';
import { createCoreScene, SHAPE_NAMES } from './ThreeCore.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';

const tierFor = (w) => (w < 640 ? 'mobile' : w < 1024 ? 'tablet' : 'desktop');

function Fallback() {
  return (
    <div role="img" aria-label="Abstract glowing blue geometric shape" className="grid h-full w-full place-items-center">
      <div className="h-44 w-44 rotate-45 rounded-3xl border border-accent/60 bg-gradient-to-br from-primary/40 to-bg shadow-glow" />
    </div>
  );
}

export default function HeroScene() {
  const boxRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const reduced = useReducedMotion();
  const [failed, setFailed] = useState(false);
  const [name, setName] = useState(SHAPE_NAMES[0]);

  useEffect(() => {
    if (failed) return;
    try {
      sceneRef.current = createCoreScene(canvasRef.current, {
        reduced,
        tier: tierFor(window.innerWidth),
        interactionEl: boxRef.current,
        viewScale: 1.5,
        onShapeChange: setName,
      });
    } catch (err) { console.warn('WebGL unavailable, showing fallback.', err); setFailed(true); }
    return () => { sceneRef.current?.dispose(); sceneRef.current = null; };
  }, [reduced, failed]);

  if (failed) return <Fallback />;
  return (
    <div
      ref={boxRef}
      role="button"
      tabIndex={0}
      aria-label="Interactive 3D website objects. Press to switch to the next object."
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sceneRef.current?.next(); } }}
      className="relative h-full w-full cursor-pointer"
    >
      <div aria-hidden="true" className="pointer-events-none absolute -inset-1/4 [mask-image:radial-gradient(closest-side,#000_65%,transparent_100%)] [-webkit-mask-image:radial-gradient(closest-side,#000_65%,transparent_100%)]">
        <div ref={canvasRef} className="light-depth h-full w-full" />
      </div>
      <p aria-live="polite" className="pointer-events-none absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-center">
        <span className="hero-caption block font-display text-lg font-semibold text-neon sm:text-xl">{name}</span>
        <span className="block text-sm text-muted">Click to switch</span>
      </p>
    </div>
  );
}