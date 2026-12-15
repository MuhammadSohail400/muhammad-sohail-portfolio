/** Deterministic PRNG so the scene looks the same on every load. */
export function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Evenly distributed points on a sphere (Fibonacci lattice). */
export function fibonacciSphere(count: number, radius: number): Float32Array {
  const out = new Float32Array(count * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    out[i * 3] = Math.cos(theta) * r * radius;
    out[i * 3 + 1] = y * radius;
    out[i * 3 + 2] = Math.sin(theta) * r * radius;
  }
  return out;
}

/** Nearest-neighbour links: drawable segments plus the index pairs (for the link graph). */
export function buildLinks(points: Float32Array, perPoint: number, maxDistance: number) {
  const n = points.length / 3;
  const seen = new Set<number>();
  const segments: number[] = [];
  const pairs: number[] = [];
  const max2 = maxDistance * maxDistance;
  for (let i = 0; i < n; i++) {
    const best: Array<[number, number]> = [];
    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      const dx = points[i * 3] - points[j * 3];
      const dy = points[i * 3 + 1] - points[j * 3 + 1];
      const dz = points[i * 3 + 2] - points[j * 3 + 2];
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > max2) continue;
      best.push([d2, j]);
      best.sort((a, b) => a[0] - b[0]);
      if (best.length > perPoint) best.pop();
    }
    for (const [, j] of best) {
      const key = i < j ? i * n + j : j * n + i;
      if (seen.has(key)) continue;
      seen.add(key);
      pairs.push(i, j);
      segments.push(points[i * 3], points[i * 3 + 1], points[i * 3 + 2], points[j * 3], points[j * 3 + 1], points[j * 3 + 2]);
    }
  }
  return { segments: new Float32Array(segments), pairs: new Uint32Array(pairs) };
}

/**
 * Random walks along the link graph. Every path becomes a chain of segments with a
 * running parameter (aPath) so a shader can slide a comet-like pulse along the chain.
 */
export function buildEnergyPaths(points: Float32Array, pairs: Uint32Array, pathCount: number, length: number, seed: number) {
  const n = points.length / 3;
  const adjacency: number[][] = Array.from({ length: n }, () => []);
  for (let k = 0; k < pairs.length; k += 2) {
    adjacency[pairs[k]].push(pairs[k + 1]);
    adjacency[pairs[k + 1]].push(pairs[k]);
  }
  const rand = mulberry32(seed);
  const position: number[] = [];
  const aPath: number[] = [];
  const aSeed: number[] = [];
  const aLen: number[] = [];
  for (let p = 0; p < pathCount; p++) {
    let current = Math.floor(rand() * n);
    let previous = -1;
    const chain = [current];
    for (let step = 0; step < length; step++) {
      const options = adjacency[current].filter((v) => v !== previous);
      if (!options.length) break;
      const next = options[Math.floor(rand() * options.length)];
      chain.push(next);
      previous = current;
      current = next;
    }
    const pathSeed = rand();
    const segs = chain.length - 1;
    for (let s = 0; s < segs; s++) {
      for (const [idx, t] of [[chain[s], s], [chain[s + 1], s + 1]] as const) {
        position.push(points[idx * 3], points[idx * 3 + 1], points[idx * 3 + 2]);
        aPath.push(t);
        aSeed.push(pathSeed);
        aLen.push(segs);
      }
    }
  }
  return {
    positions: new Float32Array(position),
    path: new Float32Array(aPath),
    seed: new Float32Array(aSeed),
    length: new Float32Array(aLen),
  };
}

/** One random 0..1 value per point (drives twinkle timing). */
export function seeds(count: number, seed: number): Float32Array {
  const rand = mulberry32(seed);
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) out[i] = rand();
  return out;
}

/** Random points in a spherical shell, used for the ambient particles. */
export function shellPoints(count: number, inner: number, outer: number, seed: number): Float32Array {
  const rand = mulberry32(seed);
  const out = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = rand() * 2 - 1;
    const phi = rand() * Math.PI * 2;
    const r = inner + (outer - inner) * Math.cbrt(rand());
    const s = Math.sqrt(1 - u * u);
    out[i * 3] = Math.cos(phi) * s * r;
    out[i * 3 + 1] = u * r * 0.8;
    out[i * 3 + 2] = Math.sin(phi) * s * r;
  }
  return out;
}
