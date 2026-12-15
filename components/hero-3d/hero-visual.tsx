'use client';
import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BrainCircuit, Code2 } from 'lucide-react';
import Hero3dBoundary from './hero-3d-boundary';
import { useHero3dCapabilities } from './use-hero-3d';
import { intro } from '@/components/hero/intro';
import type { HeroInput } from './scene/types';

// Three.js is only fetched on the client, after the hero text has rendered.
const NeuralCoreCanvas = dynamic(() => import('./neural-core-canvas'), { ssr: false });

type Phase = 'static' | 'loading' | 'ready' | 'failed';

/**
 * Hero visual. The original CSS visual (monogram, labels, chips) is always rendered
 * and is the complete fallback: no WebGL, reduced data, load failure or context
 * loss simply leave it as it was. When the 3D scene is ready it fades in behind it.
 */
export default function HeroVisual() {
  const caps = useHero3dCapabilities();
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HeroInput>({ x: 0, y: 0, hover: 0 });
  const [phase, setPhase] = useState<Phase>('static');
  const [inView, setInView] = useState(true);

  // Start loading once the page is idle so the hero text is never delayed.
  useEffect(() => {
    if (!caps.eligible || phase !== 'static') return;
    const start = () => setPhase('loading');
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(start, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(start, 600);
    return () => window.clearTimeout(id);
  }, [caps.eligible, phase]);

  // Pause rendering while the hero is off-screen.
  useEffect(() => {
    const el = root.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '80px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const animate = inView && !caps.reducedMotion;
  const interactive = phase === 'ready' && animate && caps.finePointer;

  // Gentle pointer parallax (mouse only; touch keeps the idle motion).
  useEffect(() => {
    if (!interactive) return;
    const state = input.current;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      state.x = MathClamp((e.clientX / window.innerWidth) * 2 - 1);
      state.y = MathClamp(1 - (e.clientY / window.innerHeight) * 2);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      state.x = 0;
      state.y = 0;
      state.hover = 0;
    };
  }, [interactive]);

  const fail = useCallback(() => setPhase('failed'), []);
  const ready = useCallback(() => setPhase((p) => (p === 'loading' ? 'ready' : p)), []);
  const hover = (value: 0 | 1) => (e: React.PointerEvent) => {
    if (e.pointerType === 'mouse') input.current.hover = value;
  };

  const showCanvas = phase === 'loading' || phase === 'ready';

  return (
    <div
      ref={root}
      className={`hero-visual${phase === 'ready' ? ' is-3d' : ''}`}
      aria-hidden="true"
      data-hero3d={phase}
      data-intro="pop"
      style={intro(450, 900)}
      onPointerEnter={hover(1)}
      onPointerLeave={hover(0)}
    >
      {showCanvas && (
        <div className="hero-visual-canvas">
          <Hero3dBoundary onError={fail}>
            <NeuralCoreCanvas quality={caps.quality} animate={animate} input={input} onReady={ready} onError={fail} />
          </Hero3dBoundary>
        </div>
      )}
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="visual-core">
        <div className="core-top"><span>MS / 2026</span><span className="core-live"><i /> AVAILABLE</span></div>
        <div className="core-monogram">M<span>S</span><b>.</b></div>
        <div className="core-bottom"><span>BUILDING<br />INTELLIGENT<br />SOFTWARE</span><span>24°51&apos;N<br />67°00&apos;E</span></div>
      </div>
      <div className="float-chip chip-code" style={intro(1000, 700)}><Code2 size={16} /> Full-stack systems</div>
      <div className="float-chip chip-ai" style={intro(1150, 700)}><BrainCircuit size={16} /> Applied AI</div>
      <div className="visual-caption">DESIGN · ENGINEERING · INTELLIGENCE</div>
    </div>
  );
}

const MathClamp = (v: number) => Math.max(-1, Math.min(1, v));
