'use client';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';

/**
 * One provider for the whole app:
 * - LazyMotion + `m` components keeps the Motion bundle small (domAnimation only).
 * - reducedMotion="user" drops transform/layout animation when the visitor
 *   prefers reduced motion; opacity fades remain.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
