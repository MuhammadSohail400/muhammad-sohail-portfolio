import type { CSSProperties } from 'react';

/** Per-element intro timing (ms). Consumed by styles/pages/hero-intro.css via --intro-delay / --intro-dur. */
export const intro = (delay: number, duration?: number): CSSProperties =>
  ({ '--intro-delay': `${delay}ms`, ...(duration ? { '--intro-dur': `${duration}ms` } : {}) }) as CSSProperties;
