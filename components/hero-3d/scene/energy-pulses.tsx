import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending } from 'three';
import { pulseFragment, pulseVertex } from './shaders';
import type { Theme } from './theme';
import type { Rig } from './types';

type Props = {
  data: { positions: Float32Array; path: Float32Array; seed: Float32Array; length: Float32Array };
  theme: Theme;
  rig: Rig;
};

/** Comet-like pulses sliding along chains of neural links. Brighter and faster while hovered. */
export default function EnergyPulses({ data, theme, rig }: Props) {
  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSpeed: { value: 0.2 }, uOpacity: { value: 0.8 }, uColor: { value: theme.primary } }),
    [theme],
  );
  useFrame((state) => {
    uniforms.uTime.value = state.clock.elapsedTime;
    uniforms.uSpeed.value = 0.2 + 0.18 * rig.hover;
    uniforms.uOpacity.value = (0.75 + 0.25 * rig.hover) * rig.intro;
  });
  return (
    <lineSegments renderOrder={3}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
        <bufferAttribute attach="attributes-aPath" args={[data.path, 1]} />
        <bufferAttribute attach="attributes-aSeed" args={[data.seed, 1]} />
        <bufferAttribute attach="attributes-aLen" args={[data.length, 1]} />
      </bufferGeometry>
      <shaderMaterial uniforms={uniforms} vertexShader={pulseVertex} fragmentShader={pulseFragment} transparent depthWrite={false} blending={AdditiveBlending} />
    </lineSegments>
  );
}
