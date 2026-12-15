'use client';
import { useEffect, useState } from 'react';
import type { Quality } from './scene/types';

export function hasWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = (canvas.getContext('webgl2') || canvas.getContext('webgl')) as WebGLRenderingContext | null;
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext(); // do not hold a context during the probe
    return true;
  } catch {
    return false;
  }
}

type NetworkInformation = { saveData?: boolean };

/** Chooses the render profile: smaller canvases and weaker devices get fewer points. */
export function detectQuality(): Quality {
  const narrow = window.matchMedia('(max-width: 700px)').matches;
  const tablet = window.matchMedia('(max-width: 900px)').matches;
  const cores = navigator.hardwareConcurrency || 4;
  if (narrow || (tablet && cores <= 4)) return 'low';
  if (tablet || cores <= 4) return 'medium';
  return 'high';
}

export type Hero3dCapabilities = {
  /** null until the client has checked. */
  eligible: boolean | null;
  quality: Quality;
  reducedMotion: boolean;
  /** Mouse-like pointer available (enables parallax + hover). */
  finePointer: boolean;
};

/** One-time capability check plus a live reduced-motion subscription. */
export function useHero3dCapabilities(): Hero3dCapabilities {
  const [caps, setCaps] = useState<Hero3dCapabilities>({ eligible: null, quality: 'medium', reducedMotion: false, finePointer: false });

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = (navigator as Navigator & { connection?: NetworkInformation }).connection?.saveData === true;
    setCaps({
      eligible: !saveData && hasWebGL(),
      quality: detectQuality(),
      reducedMotion: motion.matches,
      finePointer: window.matchMedia('(hover: hover) and (pointer: fine)').matches,
    });
    const onChange = () => setCaps((c) => ({ ...c, reducedMotion: motion.matches }));
    motion.addEventListener('change', onChange);
    return () => motion.removeEventListener('change', onChange);
  }, []);

  return caps;
}
