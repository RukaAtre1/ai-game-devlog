import * as THREE from "three";

/**
 * The look of the 2D character sheets: two flat tones with a crisp edge, hair drawn lock by lock,
 * and two inks (a thin coloured line inside the figure, a dark one round it).
 *
 * Vertex data: color.r shifts the shade edge (0.5 neutral), color.b is the hair lock's id,
 * tone.a the width of the dark line, inkc the colour (rgb) and width (a) of the thin one.
 */
export type ToonOptions = {
  map?: THREE.Texture | null; color?: string; tint?: number[] | string; ink?: string;
  edge?: number; soft?: number; flat?: number; gloss?: number; rim?: number; sun?: number; deep?: number;
  hair?: number; inner?: number; cut?: number; two?: number; noink?: number;
};

const color = (value: string) => ({ value: new THREE.Color(value) });

export const light = {
  uSun: { value: new THREE.Vector3(-0.42, 0.6, 0.62).normalize() },
  uLit: color("#fff0d6"), uShade: color("#b4bbd6"), uDeep: color("#8e8999"), uRim: color("#fff3e2"),
  uRes: { value: new THREE.Vector2(1280, 800) },
};

const SUN = new THREE.Vector3(-0.42, 0.6, 0.62).normalize();
const UP = new THREE.Vector3(0, 1, 0);

/** The light turns with the camera, so every side is lit the way the sheet draws it. */
export function lightFrom(camera: THREE.Camera, target: THREE.Vector3) {
  const angle = Math.atan2(camera.position.x - target.x, camera.position.z - target.z);
  light.uSun.value.copy(SUN).applyAxisAngle(UP, angle);
}

const PARS = "#include <common>\n#include <skinning_pars_vertex>\n#include <morphtarget_pars_vertex>\n";
const SKIN = `
#include <beginnormal_vertex>
#include <morphnormal_vertex>
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <begin_vertex>
#include <morphtarget_vertex>
#include <skinning_vertex>
`;

/** Cloth, skin and trims. `tint` colours the shade, `edge` moves it, `rim` is the light along the outline. */
export function makeToon(o: ToonOptions) {
  const tint = Array.isArray(o.tint)
    ? new THREE.Color().setRGB(o.tint[0], o.tint[1], o.tint[2], THREE.LinearSRGBColorSpace)
    : new THREE.Color(o.tint ?? "#fff");
  return new THREE.ShaderMaterial({
    name: "toon",
    side: o.two ? THREE.DoubleSide : THREE.FrontSide,
    vertexColors: true,
    defines: { ...(o.map && { MAP: 1 }), ...(o.cut && { CUT: 1 }) },
    uniforms: {
      ...light, map: { value: o.map ?? null }, color: color(o.color ?? "#fff"), tint: { value: tint },
      k: { value: new THREE.Vector4(o.edge ?? 0.5, o.soft ?? 0.02, o.flat ?? 0, o.gloss ?? 0) },
      rimK: { value: o.rim ?? 0.35 }, sun: { value: 1 - (o.sun ?? 0.5) }, deepK: { value: o.deep ?? 1 },
    },
    vertexShader: `${PARS}
varying vec2 vU; varying vec3 vN, vV; varying float vBias;
void main() {${SKIN}
  vBias = color.r; vU = uv;
  vec4 w = modelMatrix * vec4(transformed, 1.);
  vN = normalize(mat3(modelMatrix) * objectNormal);
  vV = cameraPosition - w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,
    fragmentShader: `
uniform vec3 uSun, uLit, uShade, uDeep, uRim, color, tint;
uniform vec4 k; uniform float rimK, sun, deepK; uniform sampler2D map;
varying vec2 vU; varying vec3 vN, vV; varying float vBias;
void main() {
  vec4 b = vec4(color, 1.);
  #ifdef MAP
  b *= texture2D(map, vU);
  #endif
  #ifdef CUT
  if (b.a < .5) discard;
  #endif
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(vV);
  float d = dot(n, uSun) * .5 + .5 + (vBias - .5) * 1.2;
  float a = max(k.y, fwidth(d) * .75);
  float s = mix(smoothstep(k.x - a, k.x + a, d), 1., k.z);
  float s2 = mix(smoothstep(k.x - .26 - a, k.x - .26 + a, d), 1., max(k.z, 1. - deepK));
  vec3 c = b.rgb * mix(mix(uDeep * tint, uShade * tint, s2), mix(uLit, vec3(1.), sun), s);
  c = mix(c, b.rgb + vec3(.32), k.w * s * smoothstep(.955, .965, dot(n, normalize(uSun + v))));
  c += uRim * b.rgb * smoothstep(.62, .68, (1. - max(dot(n, v), 0.)) * (.55 + .45 * s)) * rimK * s;
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,
  });
}

/**
 * Hair without a texture. Every lock has its own uv (x across, y root to tip) and an id, from which the
 * shine ring, the light streaks, the strand-shaped shade and the thin lines are drawn, sharp at any zoom.
 */
export function makeHair(o: ToonOptions & { colors?: Partial<Record<"lite" | "glow" | "shade" | "deep" | "line", string>>; head?: number[] }) {
  const c = { lite: "#ee9a6e", glow: "#fbd0a8", shade: "#b9583a", deep: "#96452b", line: "#914734", ...o.colors };
  const head = o.head ?? [0, 1.581, -0.009];
  return new THREE.ShaderMaterial({
    name: "hair",
    vertexColors: true,
    uniforms: {
      ...light, base: color(o.color ?? "#e07a4c"), lite: color(c.lite), glow: color(c.glow), shade: color(c.shade),
      deep: color(c.deep), line: color(c.line), edge: { value: o.edge ?? 0.36 }, inner: { value: o.inner ?? 0 },
      head: { value: new THREE.Vector3(head[0], head[1], head[2]) },
    },
    vertexShader: `${PARS}
varying vec2 vU; varying vec3 vN, vC, vP;
void main() {${SKIN}
  vC = color.rgb; vU = uv;
  vec4 w = modelMatrix * vec4(transformed, 1.);
  vP = w.xyz; vN = normalize(mat3(modelMatrix) * objectNormal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,
    fragmentShader: `
uniform vec3 uSun, base, lite, glow, shade, deep, line, head; uniform float edge, inner;
varying vec2 vU; varying vec3 vN, vC, vP;
float h1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
float n1(float x) { float i = floor(x), f = fract(x); return mix(h1(i), h1(i + 1.), f * f * (3. - 2. * f)); }
void main() {
  float id = floor(vC.b * 255. + .5) * .731 + floor(vU.x) * 3.7, a = fract(vU.x), t = vU.y, w = fwidth(vU.x);
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  float st = n1(a * 5. + id * 11.), fi = n1(a * 11. + id * 5.), side = min(a, 1. - a);
  float d = dot(n, uSun) * .5 + .5 + (vC.r - .5) * 1.1 + (st - .5) * .16 + (fi - .5) * .05;
  vec3 c = mix(base, lite, smoothstep(.45, .95, t) * .22 + (st - .5) * .3);
  c = mix(c, shade, (1. - smoothstep(.0, .20, side)) * .42 * (1. - smoothstep(.0, .05, .05 - t)) + (h1(id + 9.) - .5) * .22);
  float aa = max(.012, fwidth(d)), s = smoothstep(edge - aa, edge + aa, d), s2 = smoothstep(edge - .20 - aa, edge - .20 + aa, d);
  c = mix(mix(deep, shade, s2), c, s);
  // long soft streaks of light, and ends that turn a little browner
  float t0 = .22 + .3 * h1(id + 13.), soft = n1(a * 4. + id * 3.);
  float streak = smoothstep(.50, .60, soft) * smoothstep(t0, t0 + .16, t) * smoothstep(t0 + .62, t0 + .36, t) * (1. - inner);
  c = mix(c, lite, streak * .75 * s);
  c = mix(c, glow, smoothstep(.68, .76, soft) * streak * .38 * s);
  c = mix(c, shade, smoothstep(.70, 1., t) * .35 * s);
  // the ring: a band round the crown whose lower rim is cut into teeth by the strands
  vec3 q = vP - head; float el = atan(q.y, length(q.xz));
  float z = abs(fract(a * (1.6 + floor(h1(id) * 2.)) + h1(id + 2.)) - .5) * 2.;
  float lo = .62 - .17 * z - .05 * fi + .05 * h1(id + 4.), hi = .80 + .06 * z - .07 * st, ae = fwidth(el) * 1.2 + .004;
  float ring = smoothstep(lo - ae, lo + ae, el) * smoothstep(hi + ae, hi - ae, el) * s * smoothstep(-.35, .1, n.z) * (1. - inner);
  c = mix(c, lite, ring * .85);
  float lo2 = lo + .055, hi2 = hi - .045;
  c = mix(c, glow, smoothstep(lo2 - ae, lo2 + ae, el) * smoothstep(hi2 + ae, hi2 - ae, el) * ring * smoothstep(.45, .6, st) * .9);
  // the long edges of every lock, and a few strand lines that taper away
  float px = 1. / w, wide = mix(.9, .5, t) * smoothstep(8., 30., px);
  c = mix(c, line, (1. - smoothstep(wide, wide + 1., side * px)) * .55);
  for (int i = 0; i < 4; i++) {
    float k = float(i), x = .17 + .22 * k + .15 * (h1(id + k * 7.) - .5), r0 = .6 * h1(id + k * 3.), r1 = r0 + .25 + .4 * h1(id + k * 9.);
    float g = sin(3.14159 * clamp((t - r0) / (r1 - r0), 0., 1.)) * 1.25;
    x += .05 * sin(t * 5. + id);
    c = mix(c, line, (1. - smoothstep(g, g + .9, abs(a - x) * px)) * step(.05, g) * .62 * smoothstep(9., 30., px));
  }
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,
  });
}

/** Line shell for a whole character in one draw. `back` sinks it in metres, so only gaps deeper than that show a line. */
export function makeInk({ px, back, outer }: { px: number; back: number; outer?: string }) {
  return new THREE.ShaderMaterial({
    name: "ink",
    side: THREE.BackSide,
    defines: outer ? { OUTER: 1 } : {},
    uniforms: { ...light, outer: color(outer ?? "#000"), back: { value: back }, px: { value: px } },
    vertexShader: `${PARS}
attribute vec4 inkc, tone; uniform vec2 uRes; uniform float px, back; varying vec3 vK;
void main() {${SKIN}
  #ifdef OUTER
  float g = tone.a;
  #else
  float g = inkc.a;
  #endif
  vK = inkc.rgb;
  vec4 m = viewMatrix * modelMatrix * vec4(transformed, 1.), p = projectionMatrix * m;
  vec3 n = normalize(mat3(viewMatrix) * mat3(modelMatrix) * objectNormal);
  // px at a 1080 px tall picture, thinner when she is small on screen
  float w = px * g * (uRes.y / 1080.) * clamp(.68 * projectionMatrix[1][1] / -m.z, .35, 1.);
  p.xy += normalize(n.xy + 1e-5) * length(n.xy) * w * 2. / uRes * p.w;
  vec4 b = projectionMatrix * vec4(m.xy, m.z - back, 1.);
  p.z = b.z / b.w * p.w;
  gl_Position = p;
}`,
    fragmentShader: `
uniform vec3 outer, uLit; varying vec3 vK;
void main() {
  #ifdef OUTER
  vec3 c = outer;
  #else
  vec3 c = pow(vK, vec3(2.2));
  #endif
  gl_FragColor = vec4(c * uLit, 1.);
  #include <colorspace_fragment>
}`,
  });
}
