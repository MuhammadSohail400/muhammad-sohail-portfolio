import type { Vector3 } from 'three';

/** Mutable pointer/hover state shared with the render loop (never React state: no re-renders). */
export type HeroInput = {
  /** Pointer position, -1..1 across the viewport (0 on touch / reduced motion). */
  x: number;
  y: number;
  /** 1 while the pointer is over the hero visual, else 0. */
  hover: number;
};

/** Per-frame values the scene layers read from the root rig (plain object, mutated in useFrame). */
export type Rig = {
  /** Damped hover energy, 0..1. */
  hover: number;
  /** Entrance progress, 0..1 (1 when motion is reduced). */
  intro: number;
  /** View-space light direction; follows the pointer a little. */
  light: Vector3;
};

export type Quality = 'low' | 'medium' | 'high';

export type QualityProfile = {
  /** Points on the sphere surface. */
  points: number;
  /** Points inside the sphere body (second particle layer). */
  inner: number;
  /** Nearest-neighbour links drawn per point. */
  links: number;
  /** Free-floating particles: near layer + far layer. */
  ambient: { near: number; far: number };
  /** Energy pulses travelling along neural links: paths × segments per path. */
  pulses: { paths: number; length: number };
  /** Maximum device pixel ratio. */
  dprMax: number;
  rings: number;
  antialias: boolean;
};

export const QUALITY_PROFILES: Record<Quality, QualityProfile> = {
  low: { points: 320, inner: 36, links: 2, ambient: { near: 28, far: 20 }, pulses: { paths: 6, length: 7 }, dprMax: 1.25, rings: 2, antialias: false },
  medium: { points: 600, inner: 70, links: 2, ambient: { near: 54, far: 36 }, pulses: { paths: 10, length: 8 }, dprMax: 1.5, rings: 3, antialias: true },
  high: { points: 880, inner: 110, links: 2, ambient: { near: 80, far: 60 }, pulses: { paths: 14, length: 9 }, dprMax: 1.75, rings: 3, antialias: true },
};
