import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Color, type Group } from 'three';
import Dots from './dots';
import { mulberry32, seeds, shellPoints } from './geometry';
import type { Theme } from './theme';
import type { Rig } from './types';

type Props = {
  layer: 'near' | 'far';
  count: number;
  theme: Theme;
  rig: Rig;
  animate: boolean;
};

const LAYERS = {
  // near: larger, brighter, closer to the core; far: tiny, dim, wide shell that drifts slower
  near: { inner: 1.9, outer: 2.9, size: 2.8, opacity: 0.6, drift: 0.035, seed: 21 },
  far: { inner: 3.1, outer: 4.6, size: 1.7, opacity: 0.34, drift: -0.018, seed: 57 },
} as const;

/** Free-floating particles around the core. One draw call per layer; motion is a group rotation. */
export default function ParticleField({ layer, count, theme, rig, animate }: Props) {
  const cfg = LAYERS[layer];
  const group = useRef<Group>(null);

  const data = useMemo(() => {
    const positions = shellPoints(count, cfg.inner, cfg.outer, cfg.seed);
    const rand = mulberry32(cfg.seed + 1);
    const colors = new Float32Array(count * 3);
    const c = new Color();
    for (let i = 0; i < count; i++) {
      c.copy(theme.accentHover).lerp(theme.primary, rand());
      colors.set([c.r, c.g, c.b], i * 3);
    }
    return { positions, colors, seeds: seeds(count, cfg.seed + 2) };
  }, [count, cfg, theme]);

  useFrame((state, delta) => {
    if (!group.current) return;
    const dt = Math.min(delta, 0.05);
    if (animate) {
      group.current.rotation.y += dt * cfg.drift * (1 + 0.8 * rig.hover);
      group.current.position.y = Math.sin(state.clock.elapsedTime * (layer === 'near' ? 0.5 : 0.32)) * (layer === 'near' ? 0.06 : 0.1);
    }
    // hovering pulls the particles gently toward the core
    group.current.scale.setScalar(1 - 0.04 * rig.hover);
  });

  return (
    <group ref={group}>
      <Dots {...data} size={cfg.size} opacity={cfg.opacity} sphere={false} hoverBoost={0.18} twinkle={animate} rig={rig} renderOrder={layer === 'near' ? 5 : 1} />
    </group>
  );
}
