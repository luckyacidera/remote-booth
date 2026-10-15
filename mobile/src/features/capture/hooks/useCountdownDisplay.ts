import { useEffect, useState } from 'react';

import { countdownFixture } from '@/fixtures';
import type { CountdownSource } from '@/types/booth';

export function countdownLabelFromRemaining(remainingMs: number) {
  if (remainingMs <= 0) {
    return countdownFixture.captureLabel;
  }

  return String(Math.max(1, Math.ceil(remainingMs / 1000)));
}

export function useCountdownDisplay(source: CountdownSource, tickIntervalMs: number) {
  const [nowMs, setNowMs] = useState(source.nowMs);

  useEffect(() => {
    const interval = setInterval(() => setNowMs(source.nowMs()), tickIntervalMs);

    return () => clearInterval(interval);
  }, [source, tickIntervalMs]);

  const remainingMs = source.captureAtMs - nowMs;

  return {
    label: countdownLabelFromRemaining(remainingMs),
    remainingMs,
  };
}

