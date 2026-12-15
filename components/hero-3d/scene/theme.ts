import { Color } from 'three';

/** Reads the design tokens (styles/tokens/colors.css) so the scene never drifts from the UI palette. */
function token(name: string, fallback: string): Color {
  const value = typeof document === 'undefined' ? '' : getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new Color(value || fallback);
}

export function readTheme() {
  return {
    accent: token('--color-accent', '#3b82f6'),
    accentHover: token('--color-accent-hover', '#60a5fa'),
    primary: token('--color-primary', '#93c5fd'),
    fill: token('--color-bg-raised', '#0b1220'),
  };
}
export type Theme = ReturnType<typeof readTheme>;
