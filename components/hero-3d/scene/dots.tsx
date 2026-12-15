import { useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { dotsFragment, dotsVertex } from './shaders';
import type { Rig } from './types';

type Props = {
  positions: Float32Array;
  colors: Float32Array;
  seeds: Float32Array;
  size: number;
  opacity: number;
  /** 1 = fade the far hemisphere and apply light (sphere layers); 0 = free particles. */
  sphere: boolean;
  /** Extra opacity when hovered. */
  hoverBoost?: number;
  twinkle: boolean;
  rig: Rig;
  renderOrder: number;
};

/** One layer of round points. Owns its uniforms and updates them inside useFrame (no React state). */
export default function Dots({ positions, colors, seeds, size, opacity, sphere, hoverBoost = 0.1, twinkle, rig, renderOrder }: Props) {
  const dpr = useThree((s) => s.viewport.dpr);
  const uniforms = useMemo(
    () => ({
      uSize: { value: size },
      uPixelRatio: { value: 1 },
      uFade: { value: sphere ? 1 : 0 },
      uOpacity: { value: opacity },
      uTime: { value: 0 },
      uTwinkle: { value: twinkle ? 1 : 0 },
      uLight: { value: rig.light },
    }),
    [size, opacity, sphere, twinkle, rig],
  );

  useFrame((state) => {
    uniforms.uPixelRatio.value = dpr;
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uOpacity.value = (opacity + hoverBoost * rig.hover) * rig.intro;
  });

  return (
    <points renderOrder={renderOrder}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial uniforms={uniforms} vertexShader={dotsVertex} fragmentShader={dotsFragment} transparent depthWrite={false} />
    </points>
  );
}
