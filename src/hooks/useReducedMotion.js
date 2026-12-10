import { useEffect, useState } from 'react';
const Q = '(prefers-reduced-motion: reduce)';
export default function useReducedMotion() {
  const [reduced, setReduced] = useState(() => typeof window !== 'undefined' && window.matchMedia(Q).matches);
  useEffect(() => {
    const mq = window.matchMedia(Q); const fn = (e) => setReduced(e.matches);
    mq.addEventListener('change', fn); return () => mq.removeEventListener('change', fn);
  }, []);
  return reduced;
}
