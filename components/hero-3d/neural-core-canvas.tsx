'use client';
import type { RefObject } from 'react';
import { Canvas } from '@react-three/fiber';
import NeuralCore from './scene/neural-core';
import { QUALITY_PROFILES, type HeroInput, type Quality } from './scene/types';

type Props = {
  quality: Quality;
  /** false = render a single static frame (reduced motion, off-screen). */
  animate: boolean;
  input: RefObject<HeroInput>;
  onReady: () => void;
  onError: () => void;
};

/** Default export so it can be code-split with next/dynamic. */
export default function NeuralCoreCanvas({ quality, animate, input, onReady, onError }: Props) {
  const profile = QUALITY_PROFILES[quality];
  return (
    <Canvas
      frameloop={animate ? 'always' : 'demand'}
      dpr={[1, profile.dprMax]}
      camera={{ position: [0, 0, 6.2], fov: 40, near: 0.1, far: 30 }}
      gl={{ antialias: profile.antialias, alpha: true, powerPreference: 'default' }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.domElement.addEventListener('webglcontextlost', (event) => {
          event.preventDefault();
          onError();
        });
        requestAnimationFrame(() => requestAnimationFrame(onReady));
      }}
    >
      <NeuralCore profile={profile} input={input} animate={animate} />
    </Canvas>
  );
}
