/**
 * Small shaders. Colour goes through <colorspace_fragment> so it matches the CSS palette.
 *
 * dots   : round points with far-side fade, one soft light (pointer-driven) and
 *          occasional "node flashes" (a minority of points brighten and swell briefly).
 * links  : static neural links, far side faded.
 * pulses : comet-like energy travelling along chains of links.
 * rim    : silhouette light / inner glow on a sphere.
 */
export const dotsVertex = /* glsl */ `
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uFade;
  uniform float uTime;
  uniform float uTwinkle;
  uniform vec3 uLight;
  attribute vec3 aColor;
  attribute float aSeed;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vShade;
  varying float vFlash;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec3 n = normalize(normalMatrix * position);
    float facing = dot(n, normalize(-mv.xyz));
    float lit = max(dot(n, normalize(uLight)), 0.0);
    // ~1 in 5 points can flash; each on its own slow rhythm
    float flash = uTwinkle * pow(max(0.0, sin(uTime * 1.15 + aSeed * 43.0)), 18.0) * step(0.8, fract(aSeed * 7.7));
    vAlpha = mix(1.0, 0.16 + 0.84 * smoothstep(-0.3, 0.5, facing), uFade);
    vShade = mix(1.0, 0.6 + 0.75 * lit, uFade);
    vFlash = flash;
    vColor = aColor;
    gl_PointSize = uSize * uPixelRatio * (6.0 / -mv.z) * (1.0 + flash * 1.3);
    gl_Position = projectionMatrix * mv;
  }
`;

export const dotsFragment = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vShade;
  varying float vFlash;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    vec3 col = mix(vColor * vShade, vec3(0.78, 0.9, 1.0), vFlash * 0.85);
    float a = smoothstep(0.5, 0.12, d) * vAlpha * uOpacity * (1.0 + vFlash * 0.7);
    gl_FragColor = vec4(col, min(a, 1.0));
    #include <colorspace_fragment>
  }
`;

export const linksVertex = /* glsl */ `
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float facing = dot(normalize(normalMatrix * position), normalize(-mv.xyz));
    vAlpha = 0.08 + 0.92 * smoothstep(-0.1, 0.6, facing);
    gl_Position = projectionMatrix * mv;
  }
`;

export const linksFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    gl_FragColor = vec4(uColor, uOpacity * vAlpha);
    #include <colorspace_fragment>
  }
`;

export const pulseVertex = /* glsl */ `
  attribute float aPath;
  attribute float aSeed;
  attribute float aLen;
  varying float vPath;
  varying float vSeed;
  varying float vLen;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float facing = dot(normalize(normalMatrix * position), normalize(-mv.xyz));
    vAlpha = 0.1 + 0.9 * smoothstep(-0.1, 0.6, facing);
    vPath = aPath;
    vSeed = aSeed;
    vLen = aLen;
    gl_Position = projectionMatrix * mv;
  }
`;

export const pulseFragment = /* glsl */ `
  uniform float uTime;
  uniform float uSpeed;
  uniform float uOpacity;
  uniform vec3 uColor;
  varying float vPath;
  varying float vSeed;
  varying float vLen;
  varying float vAlpha;
  void main() {
    float cycle = fract(uTime * uSpeed + vSeed);
    float head = cycle * (vLen + 4.0) - 2.0;       // travels a little past both ends, then rests
    float d = vPath - head;
    float glow = d < 0.0 ? exp(d * 0.95) : exp(-d * d * 9.0); // trailing tail, tight head
    gl_FragColor = vec4(uColor, glow * uOpacity * vAlpha);
    #include <colorspace_fragment>
  }
`;

export const rimVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vView = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

export const rimFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uIntensity;
  uniform float uInvert; // 0 = glow on the silhouette, 1 = glow in the centre
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    float d = max(dot(vNormal, vView), 0.0);
    float glow = mix(pow(1.0 - d, 2.6), pow(d, 3.0), uInvert);
    gl_FragColor = vec4(uColor, glow * uIntensity);
    #include <colorspace_fragment>
  }
`;
