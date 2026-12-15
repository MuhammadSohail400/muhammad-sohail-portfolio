#!/usr/bin/env node
/**
 * Dependency-free CSS guard for the design system.
 *   1. Only the approved @media conditions may appear (see tokens/breakpoints.css).
 *   2. Every var(--token) must be defined somewhere in styles/ or app/.
 *   3. Raw hex colours are only allowed in tokens/ and in the two files that
 *      contain decorative, CSS-built placeholder art.
 * Run with:  npm run lint:css
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const ALLOWED_MEDIA = new Set([
  '(max-width: 900px)',
  '(max-width: 700px)',
  '(prefers-reduced-motion: reduce)',
  '(forced-colors: active)',
  '(hover: hover)',
]);
/** Custom properties written at runtime (inline style or JS), so they have no static definition. */
const RUNTIME_VARS = new Set(['--i', '--intro-delay', '--intro-dur']);
const HEX_ALLOWED = [/^styles\/tokens\//, /^styles\/components\/project-card\.css$/, /^styles\/pages\/case-study\.css$/, /^styles\/pages\/phase-3\.css$/];

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith('.css') ? [p] : [];
  });
}

const files = [...walk(join(root, 'styles')), join(root, 'app/globals.css')];
const sources = files.map((f) => ({ file: relative(root, f), css: readFileSync(f, 'utf8') }));
const strip = (css) => css.replace(/\/\*[\s\S]*?\*\//g, '');

const defined = new Set();
for (const { css } of sources) for (const m of strip(css).matchAll(/(--[a-z0-9-]+)\s*:/gi)) defined.add(m[1]);

const errors = [];
for (const { file, css } of sources) {
  const code = strip(css);
  for (const m of code.matchAll(/@media\s*([^{]+)\{/g)) {
    const cond = m[1].trim().replace(/\s+/g, ' ');
    if (!ALLOWED_MEDIA.has(cond)) errors.push(`${file}: unapproved @media ${cond}`);
  }
  for (const m of code.matchAll(/var\((--[a-z0-9-]+)/gi)) {
    if (!defined.has(m[1]) && !RUNTIME_VARS.has(m[1])) errors.push(`${file}: undefined token ${m[1]}`);
  }
  if (!HEX_ALLOWED.some((re) => re.test(file))) {
    for (const m of code.matchAll(/#[0-9a-f]{3,8}\b/gi)) errors.push(`${file}: raw colour ${m[0]} — use a token`);
  }
}

if (errors.length) {
  console.error(`CSS check failed (${errors.length}):\n- ${[...new Set(errors)].join('\n- ')}`);
  process.exit(1);
}
console.log(`CSS check passed: ${files.length} files, ${defined.size} tokens, breakpoints OK.`);
