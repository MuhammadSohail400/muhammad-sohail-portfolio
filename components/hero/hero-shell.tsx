'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Module scope survives client-side navigation, so returning to the homepage does not replay the intro. */
let introPlayed = false;

/**
 * Hero wrapper: owns the atmosphere layers and the pointer-driven effects.
 * - intro: CSS-only choreography (styles/pages/hero-intro.css); this component only decides whether it already played.
 * - cursor spotlight + layer parallax: one rAF loop that writes `transform` / `translate` directly on three
 *   layers (no React state, no inherited CSS variables). Mouse pointers only, off for reduced motion.
 *   The loop sleeps as soon as everything has settled.
 */
export default function HeroShell({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const spot = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const [played] = useState(() => introPlayed); // false on the server and on the first load
  const [pointerFx, setPointerFx] = useState(false);

  useEffect(() => {
    introPlayed = true;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPointerFx(fine.matches && !motion.matches);
    sync();
    fine.addEventListener('change', sync);
    motion.addEventListener('change', sync);
    return () => {
      fine.removeEventListener('change', sync);
      motion.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    const el = root.current;
    const light = spot.current;
    const halo = glow.current;
    const grid = el?.querySelector<HTMLElement>('.hero-grid');
    if (!pointerFx || !el || !light || !halo || !grid) return;

    const target = { sx: 0, sy: 0, x: 0, y: 0 };
    const cur = { sx: 0, sy: 0, x: 0, y: 0 };
    let inside = false;
    let raf = 0;

    const tick = () => {
      raf = 0;
      cur.sx += (target.sx - cur.sx) * 0.14;
      cur.sy += (target.sy - cur.sy) * 0.14;
      cur.x += (target.x - cur.x) * 0.07;
      cur.y += (target.y - cur.y) * 0.07;
      light.style.transform = `translate3d(${cur.sx.toFixed(1)}px, ${cur.sy.toFixed(1)}px, 0)`;
      // layers drift against the pointer at different rates (depth)
      halo.style.translate = `${(-cur.x * 14).toFixed(2)}px ${(-cur.y * 10).toFixed(2)}px`;
      grid.style.translate = `${(-cur.x * 8).toFixed(2)}px ${(-cur.y * 6).toFixed(2)}px`;
      const settled = Math.abs(target.x - cur.x) < 0.002 && Math.abs(target.y - cur.y) < 0.002 && Math.abs(target.sx - cur.sx) < 0.5 && Math.abs(target.sy - cur.sy) < 0.5;
      if (!settled) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      target.sx = e.clientX - r.left;
      target.sy = e.clientY - r.top;
      target.x = (target.sx / r.width) * 2 - 1;
      target.y = (target.sy / r.height) * 2 - 1;
      if (!inside) {
        inside = true;
        cur.sx = target.sx; // enter where the pointer is, no fly-in from the corner
        cur.sy = target.sy;
        el.dataset.spot = 'on';
      }
      kick();
    };
    const onLeave = () => {
      inside = false;
      target.x = 0;
      target.y = 0;
      el.dataset.spot = 'off';
      kick();
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
      el.dataset.spot = 'off';
      halo.style.translate = '';
      grid.style.translate = '';
    };
  }, [pointerFx]);

  return (
    <section ref={root} className={`hero${played ? ' hero--played' : ''}`} id="top" data-spot="off">
      <div ref={glow} className="hero-glow" aria-hidden="true" />
      <div className="hero-dust hero-dust--far" aria-hidden="true" />
      <div className="hero-dust" aria-hidden="true" />
      <div ref={spot} className="hero-spotlight" aria-hidden="true" />
      {children}
    </section>
  );
}
