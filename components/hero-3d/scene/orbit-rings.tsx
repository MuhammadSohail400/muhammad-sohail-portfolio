import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group, Mesh, MeshBasicMaterial } from 'three';
import type { Theme } from './theme';
import type { QualityProfile, Rig } from './types';

const RINGS = [
  { radius: 2.05, tilt: [1.15, 0.2, -0.45], speed: 0.1, opacity: 0.34, node: true, wobble: 0.05 },
  { radius: 2.35, tilt: [0.55, 0.9, 0.2], speed: -0.065, opacity: 0.2, node: true, wobble: 0.04 },
  { radius: 1.85, tilt: [1.9, -0.3, 0.7], speed: 0.16, opacity: 0.14, node: false, wobble: 0.06 },
] as const;

type Props = { profile: QualityProfile; theme: Theme; rig: Rig; animate: boolean };

/** Orbital rings: each turns at its own speed, precesses slightly, and carries a pulsing node. */
export default function OrbitRings({ profile, theme, rig, animate }: Props) {
  const rings = RINGS.slice(0, profile.rings);
  const tilts = useRef<Array<Group | null>>([]);
  const spins = useRef<Array<Group | null>>([]);
  const mats = useRef<Array<MeshBasicMaterial | null>>([]);
  const nodes = useRef<Array<Mesh | null>>([]);

  useFrame((state, delta) => {
    const h = rig.hover;
    const t = state.clock.elapsedTime;
    const dt = Math.min(delta, 0.05);
    rings.forEach((ring, i) => {
      const spin = spins.current[i];
      if (spin && animate) spin.rotation.z += ring.speed * dt * (1 + 0.9 * h);
      const tilt = tilts.current[i];
      if (tilt && animate) tilt.rotation.x = ring.tilt[0] + Math.sin(t * 0.35 + i * 2) * ring.wobble;
      const mat = mats.current[i];
      if (mat) mat.opacity = ring.opacity * (1 + 0.6 * h) * rig.intro;
      const node = nodes.current[i];
      if (node) node.scale.setScalar((1 + (animate ? 0.35 * Math.max(0, Math.sin(t * 1.6 + i * 1.7)) : 0) + 0.5 * h) * rig.intro);
    });
  });

  return (
    <group>
      {rings.map((ring, i) => (
        <group key={i} ref={(g) => { tilts.current[i] = g; }} rotation={[ring.tilt[0], ring.tilt[1], ring.tilt[2]]}>
          <group ref={(g) => { spins.current[i] = g; }} rotation={[0, 0, i * 1.9]}>
            <mesh>
              <torusGeometry args={[ring.radius, 0.0045, 6, 160]} />
              <meshBasicMaterial ref={(m) => { mats.current[i] = m; }} color={theme.primary} transparent opacity={ring.opacity} depthWrite={false} />
            </mesh>
            {ring.node && (
              <mesh ref={(m) => { nodes.current[i] = m; }} position={[ring.radius, 0, 0]}>
                <sphereGeometry args={[0.04, 12, 12]} />
                <meshBasicMaterial color={theme.primary} />
              </mesh>
            )}
          </group>
        </group>
      ))}
    </group>
  );
}
