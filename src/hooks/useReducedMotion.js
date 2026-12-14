import { useEffect, useState } from 'react';
import { isReducedMotionActive, setReducedMotionActive } from '../animations/gsapConfig';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(() => isReducedMotionActive());

  useEffect(() => {
    setReducedMotionActive(reduced);
  }, [reduced]);

  return [reduced, setReduced];
}
