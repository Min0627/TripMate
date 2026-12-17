// Counts from 0 up to a number, like a ticket counter rolling over.
// Example: const shown = useCountUp(12);  // shows 0, 1, 2 ... 12

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'react-native-reanimated';

export function useCountUp(target: number, durationMs: number = 900): number {
  // If the phone's "reduce motion" accessibility setting is on, skip the animation.
  const reduceMotion = useReducedMotion();
  const [elapsed, setElapsed] = useState(reduceMotion ? durationMs : 0);

  useEffect(() => {
    if (reduceMotion) return;
    const startedAt = Date.now();
    const timer = setInterval(() => {
      const passed = Math.min(Date.now() - startedAt, durationMs);
      setElapsed(passed);
      if (passed >= durationMs) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [durationMs, reduceMotion]);

  // Ease-out: fast at the start, slowing gently as it lands on the target.
  const progress = Math.min(elapsed / durationMs, 1);
  const eased = 1 - Math.pow(1 - progress, 3);
  return Math.round(target * eased);
}
