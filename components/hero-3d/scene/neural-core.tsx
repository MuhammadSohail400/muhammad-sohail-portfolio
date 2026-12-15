import { useMemo, useRef, type RefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { MathUtils, Vector3, type Group, type PerspectiveCamera } from 'three';
import CoreSphere from './core-sphere';
import OrbitRings from './orbit-rings';
import ParticleField from './particle-field';
import { readTheme } from './theme';
import type { HeroInput, QualityProfile, Rig } from './types';

type Props = { profile: QualityProfile; input: RefObject<HeroInput>; animate: boolean };

/** Width (scene units) the full composition needs; the root is scaled down on narrow canvases. */
const COMPOSITION_WIDTH = 4.9;
/** Resting pose used when motion is reduced (a flattering, slightly turned angle). */
const REST_SPIN = 0.7;
const INTRO_SECONDS = 1.5;

/**
 * Root rig: entrance, slow spin, breathing, damped pointer parallax and hover energy.
 * Layers sit in separate groups that move at different rates (depth).
 * Everything lives in mutable objects and runs in useFrame, so React never re-renders.
 */
export default function NeuralCore({ profile, input, animate }: Props) {
  const theme = useMemo(readTheme, []);
  const root = useRef<Group>(null);
  const sphere = useRef<Group>(null);
  const rings = useRef<Group>(null);
  const near = useRef<Group>(null);
  const far = useRef<Group>(null);
  const rig = useMemo<Rig>(() => ({ hover: 0, intro: animate ? 0 : 1, light: new Vector3(-0.55, 0.6, 0.75) }), [animate]);
  const pose = useRef({ x: 0, y: 0, spin: REST_SPIN });

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const live = animate ? input.current : { x: 0, y: 0, hover: 0 };
    const p = pose.current;
    const t = state.clock.elapsedTime;

    rig.hover = MathUtils.damp(rig.hover, live.hover, 4, dt);
    p.x = MathUtils.damp(p.x, live.x, 2.6, dt);
    p.y = MathUtils.damp(p.y, live.y, 2.6, dt);
    if (animate) {
      p.spin += dt * 0.11 * (1 + 0.7 * rig.hover);
      rig.intro = Math.min(1, rig.intro + dt / INTRO_SECONDS);
    }
    const eased = 1 - Math.pow(1 - rig.intro, 3);
    rig.light.set(-0.55 + p.x * 0.55, 0.6 + p.y * 0.45, 0.75);

    const camera = state.camera as PerspectiveCamera;
    const visibleHeight = 2 * Math.tan(MathUtils.degToRad(camera.fov) / 2) * camera.position.z;
    const fit = Math.min(1, (visibleHeight * (state.size.width / state.size.height)) / COMPOSITION_WIDTH);
    const breathe = animate ? 1 + 0.014 * Math.sin(t * 0.9) : 1;

    if (root.current) {
      root.current.scale.setScalar(fit * breathe * (1 + rig.hover * 0.03) * (0.86 + 0.14 * eased));
      root.current.rotation.y = p.x * 0.3;
      root.current.rotation.x = -p.y * 0.18;
      root.current.position.y = animate ? Math.sin(t * 0.6) * 0.04 : 0;
    }
    if (sphere.current) {
      sphere.current.rotation.y = p.spin;
      sphere.current.rotation.z = 0.32;
    }
    // depth parallax: each layer drifts against the pointer at its own rate
    if (rings.current) rings.current.position.set(p.x * 0.1, p.y * 0.07, 0);
    if (near.current) near.current.position.set(-p.x * 0.2, -p.y * 0.14, 0);
    if (far.current) far.current.position.set(-p.x * 0.38, -p.y * 0.26, 0);
  });

  return (
    <group ref={root}>
      <group ref={far}>
        <ParticleField layer="far" count={profile.ambient.far} theme={theme} rig={rig} animate={animate} />
      </group>
      <group ref={sphere}>
        <CoreSphere profile={profile} theme={theme} rig={rig} animate={animate} />
      </group>
      <group ref={rings}>
        <OrbitRings profile={profile} theme={theme} rig={rig} animate={animate} />
      </group>
      <group ref={near}>
        <ParticleField layer="near" count={profile.ambient.near} theme={theme} rig={rig} animate={animate} />
      </group>
    </group>
  );
}
