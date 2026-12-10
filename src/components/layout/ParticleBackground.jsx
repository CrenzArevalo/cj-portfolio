import { useEffect, useRef } from 'react';
import { createParticleField } from './ParticleField.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';

export default function ParticleBackground() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const w = window.innerWidth;
    const count = w < 640 ? 120 : w < 1024 ? 250 : 450;
    let field;
    try { field = createParticleField(ref.current, { reduced, count }); }
    catch (err) { console.warn('WebGL unavailable, skipping particle background.', err); }
    return () => field?.dispose();
  }, [reduced]);
  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-0" />;
}