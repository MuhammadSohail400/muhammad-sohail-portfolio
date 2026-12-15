import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, Color } from 'three';
import Dots from './dots';
import EnergyPulses from './energy-pulses';
import { buildEnergyPaths, buildLinks, fibonacciSphere, mulberry32, seeds } from './geometry';
import { linksFragment, linksVertex, rimFragment, rimVertex } from './shaders';
import type { Theme } from './theme';
import type { QualityProfile, Rig } from './types';

export const CORE_RADIUS = 1.5;
const DOT_SIZE = { low: 4.6, medium: 3.8, high: 3.4 };

type Props = { profile: QualityProfile; theme: Theme; rig: Rig; animate: boolean };

function tint(count: number, from: Color, to: Color, seed: number, curve: number) {
  const rand = mulberry32(seed);
  const out = new Float32Array(count * 3);
  const c = new Color();
  for (let i = 0; i < count; i++) {
    c.copy(from).lerp(to, Math.pow(rand(), curve));
    out.set([c.r, c.g, c.b], i * 3);
  }
  return out;
}

/**
 * Digital sphere. Layers (back to front): dark body, inner glow, silhouette rim,
 * inner particle shell, neural links, travelling energy pulses, surface nodes.
 */
export default function CoreSphere({ profile, theme, rig, animate }: Props) {
  const surface = useMemo(() => {
    const positions = fibonacciSphere(profile.points, CORE_RADIUS);
    const spacing = CORE_RADIUS * Math.sqrt((4 * Math.PI) / profile.points);
    const { segments, pairs } = buildLinks(positions, profile.links, spacing * 1.75);
    return {
      positions,
      colors: tint(profile.points, theme.accent, theme.primary, 7, 1.6),
      seeds: seeds(profile.points, 11),
      links: segments,
      pulses: buildEnergyPaths(positions, pairs, profile.pulses.paths, profile.pulses.length, 5),
    };
  }, [profile, theme]);

  const inner = useMemo(
    () => ({
      positions: fibonacciSphere(profile.inner, CORE_RADIUS * 0.62),
      colors: tint(profile.inner, theme.accent, theme.accentHover, 19, 1),
      seeds: seeds(profile.inner, 23),
    }),
    [profile, theme],
  );

  const size = profile.points > 700 ? DOT_SIZE.high : profile.points > 400 ? DOT_SIZE.medium : DOT_SIZE.low;
  const linkUniforms = useMemo(() => ({ uColor: { value: theme.accentHover }, uOpacity: { value: 0.2 } }), [theme]);
  const rim = useMemo(() => ({ uColor: { value: theme.accentHover }, uIntensity: { value: 0.5 }, uInvert: { value: 0 } }), [theme]);
  const glow = useMemo(() => ({ uColor: { value: theme.accent }, uIntensity: { value: 0.42 }, uInvert: { value: 1 } }), [theme]);

  useFrame((state) => {
    const h = rig.hover;
    const breathe = animate ? 0.5 + 0.5 * Math.sin(state.clock.elapsedTime * 0.9) : 0.5;
    linkUniforms.uOpacity.value = (0.18 + 0.16 * h) * rig.intro;
    rim.uIntensity.value = (0.46 + 0.1 * breathe + 0.3 * h) * rig.intro;
    glow.uIntensity.value = (0.36 + 0.12 * breathe + 0.22 * h) * rig.intro;
  });

  return (
    <group>
      {/* dark body gives the far side depth */}
      <mesh renderOrder={0}>
        <sphereGeometry args={[CORE_RADIUS * 0.985, 40, 28]} />
        <meshBasicMaterial color={theme.fill} transparent opacity={0.6} depthWrite={false} />
      </mesh>
      {/* inner glow behind the monogram */}
      <mesh renderOrder={1} scale={0.62}>
        <sphereGeometry args={[CORE_RADIUS, 32, 24]} />
        <shaderMaterial uniforms={glow} vertexShader={rimVertex} fragmentShader={rimFragment} transparent depthWrite={false} blending={AdditiveBlending} />
      </mesh>
      {/* silhouette rim light */}
      <mesh renderOrder={1} scale={1.035}>
        <sphereGeometry args={[CORE_RADIUS, 40, 28]} />
        <shaderMaterial uniforms={rim} vertexShader={rimVertex} fragmentShader={rimFragment} transparent depthWrite={false} blending={AdditiveBlending} />
      </mesh>
      {/* particle layer 1: inner shell, seen through the body */}
      <Dots {...inner} size={size * 0.62} opacity={0.5} sphere twinkle={false} rig={rig} renderOrder={2} />
      <lineSegments renderOrder={2}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[surface.links, 3]} />
        </bufferGeometry>
        <shaderMaterial uniforms={linkUniforms} vertexShader={linksVertex} fragmentShader={linksFragment} transparent depthWrite={false} />
      </lineSegments>
      {animate && <EnergyPulses data={surface.pulses} theme={theme} rig={rig} />}
      {/* particle layer 2: surface nodes (some flash) */}
      <Dots positions={surface.positions} colors={surface.colors} seeds={surface.seeds} size={size} opacity={0.88} sphere twinkle={animate} rig={rig} renderOrder={4} />
    </group>
  );
}
