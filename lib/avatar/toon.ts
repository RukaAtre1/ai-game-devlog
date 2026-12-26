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
  /** Softer light: `vol` rounds the lit side, `sheen` is a silk highlight, `grad` the colour where color.b is 1. */
  vol?: number; sheen?: number; grad?: string;
  /** Hair colours, the tint at the ends, the crown ring's strength, and how many thin lines a lock carries. */
  lite?: string; glow?: string; shade?: string; deepest?: string; line?: string;
  tip?: string; end?: string; tipK?: number; ring?: number; lineK?: number; lines?: number; sideK?: number; head?: number[]; marks?: number;
};

const color = (value: string) => ({ value: new THREE.Color(value) });

/** The colours a character is lit with, and how far (in radians) the light stands beside its usual place. */
export type Tone = { lit?: string; shade?: string; deep?: string; rim?: string; turn?: number };
const DAY = { lit: "#fff0d6", shade: "#b4bbd6", deep: "#8e8999", rim: "#fff3e2" };
const SUN = new THREE.Vector3(-0.42, 0.6, 0.62).normalize();
const UP = new THREE.Vector3(0, 1, 0);
let turn = 0;

export const light = {
  uSun: { value: SUN.clone() },
  uLit: color(DAY.lit), uShade: color(DAY.shade), uDeep: color(DAY.deep), uRim: color(DAY.rim),
  uRes: { value: new THREE.Vector2(1280, 800) },
};

/** Lights the scene in a character's own colours. Without any, it goes back to daylight. */
export function setTone(tone: Tone = {}) {
  const { lit, shade, deep, rim } = { ...DAY, ...tone };
  light.uLit.value.set(lit);
  light.uShade.value.set(shade);
  light.uDeep.value.set(deep);
  light.uRim.value.set(rim);
  turn = tone.turn ?? 0;
}

/** The light turns with the camera, so every side is lit the way the sheet draws it. */
export function lightFrom(camera: THREE.Camera, target: THREE.Vector3) {
  const angle = Math.atan2(camera.position.x - target.x, camera.position.z - target.z);
  light.uSun.value.copy(SUN).applyAxisAngle(UP, angle + turn);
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

/** Empty border round every picture on the shared sheet, in pixels, so neighbours never bleed into each other. */
const GUTTER = 16;
/** Widest and tallest sheet, which every tablet and phone can hold. */
const SHEET = 4096;

/** Places boxes on a sheet of the given width, lowest free spot first. Returns the height that takes. */
function pack(boxes: { x: number; y: number; w: number; h: number }[], width: number) {
  const placed: typeof boxes = [];
  let height = 0;
  for (const box of [...boxes].sort((a, b) => b.h - a.h || b.w - a.w)) {
    const spots = [[0, 0], ...placed.flatMap((p) => [[p.x + p.w, p.y], [p.x, p.y + p.h], [p.x + p.w, 0], [0, p.y + p.h]])]
      .sort((a, b) => a[1] - b[1] || a[0] - b[0]);
    const [x, y] = spots.find(([x, y]) => x + box.w <= width
      && placed.every((p) => x + box.w <= p.x || p.x + p.w <= x || y + box.h <= p.y || p.y + p.h <= y)) ?? [0, Infinity];
    Object.assign(box, { x, y });
    placed.push(box);
    height = Math.max(height, y + box.h);
  }
  return height;
}

type Picture = { width: number; height: number };

/** Sizes the pictures take on a sheet, and the smallest sheet that holds them all, if one does. */
function layOut(pictures: Picture[]) {
  const boxes = pictures.map(({ width, height }) => ({
    x: 0, y: 0, w: Math.min(width + 2 * GUTTER, SHEET), h: Math.min(height + 2 * GUTTER, SHEET),
  }));
  const widest = Math.max(1, ...boxes.map((box) => box.w));
  const [best] = [1024, 2080, 3072, SHEET].filter((w) => w >= widest).map((w) => ({ w, h: Math.max(1, pack(boxes, w)) }))
    .filter(({ h }) => h <= SHEET).sort((p, q) => p.w * p.h - q.w * q.h);
  if (best) pack(boxes, best.w);
  return best && { boxes, width: best.w, height: best.h };
}

/** Shares out parts so that each group's pictures fit on one sheet. */
export function groupBySheet<T extends { options: ToonOptions }>(parts: T[]) {
  const groups: T[][] = [];
  const pictures = (group: T[]) => [...new Set(group.flatMap(({ options }) => options.map ?? []))].map((map) => map.image as Picture);
  for (const part of parts) {
    const group = groups.find((g) => layOut(pictures([...g, part])));
    if (group) group.push(part);
    else groups.push([part]);
  }
  return groups;
}

/** Draws many pictures onto one sheet. Each keeps repeating past its edges, as it did on its own. */
function makeSheet(maps: THREE.Texture[]) {
  const { boxes, width, height } = layOut(maps.map((map) => map.image as Picture))!;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const pen = canvas.getContext("2d")!;
  maps.forEach(({ image }, i) => {
    const { x, y, w, h } = boxes[i], iw = w - 2 * GUTTER, ih = h - 2 * GUTTER;
    pen.save();
    pen.beginPath();
    pen.rect(x, y, w, h);
    pen.clip();
    for (let v = GUTTER % ih - ih; v < h; v += ih)
      for (let u = GUTTER % iw - iw; u < w; u += iw) pen.drawImage(image, x + u, y + v, iw, ih);
    pen.restore();
  });
  const map = new THREE.CanvasTexture(canvas);
  map.flipY = false;
  map.colorSpace = THREE.SRGBColorSpace;
  // No anisotropy: with it, some WebKit drivers draw dotted lines wherever a picture starts over.
  map.anisotropy = 1;
  return { map, rects: boxes.map((b) => [(b.x + GUTTER) / width, (b.y + GUTTER) / height, (b.w - 2 * GUTTER) / width, (b.h - 2 * GUTTER) / height]) };
}

const TEXELS = 6;

/**
 * Cloth, skin and trims, as many in one draw as fit on one sheet. Every part has a row of numbers in a small table, and tone.g says which.
 * `tint` colours the shade, `edge` moves it, `rim` is the light along the outline. The uniform `lift` counts a part
 * as that many metres nearer, so drawn-on eyes and mouths never sink into the skin.
 */
export function makeToon(parts: ToonOptions[]) {
  const maps = [...new Set(parts.flatMap((o) => o.map ?? []))], { map, rects } = makeSheet(maps);
  const rgb = (value: string) => new THREE.Color(value).toArray();
  const rows = new Float32Array(parts.flatMap((o) => [
    ...rgb(o.color ?? "#fff"), o.vol ?? 0,
    ...(Array.isArray(o.tint) ? o.tint : rgb(o.tint ?? "#fff")), o.sheen ?? 0,
    o.edge ?? 0.5, o.soft ?? 0.02, o.flat ?? 0, o.gloss ?? 0,
    o.rim ?? 0.35, 1 - (o.sun ?? 0.5), o.deep ?? 1, o.cut ?? 0,
    ...rgb(o.grad ?? "#fff"), 0,
    ...(o.map ? rects[maps.indexOf(o.map)] : [0, 0, 0, 0]),
  ]));
  const table = new THREE.DataTexture(rows, TEXELS, parts.length, THREE.RGBAFormat, THREE.FloatType);
  table.needsUpdate = true;
  return new THREE.ShaderMaterial({
    name: "toon",
    vertexColors: true,
    defines: parts.some((o) => o.cut) ? { CUT: 1 } : {},
    uniforms: { ...light, map: { value: map }, table: { value: table }, lift: { value: 0 } },
    vertexShader: `${PARS}
uniform float lift; varying vec2 vU; varying vec3 vN, vV; varying vec2 vBias; flat varying int vPart;
void main() {${SKIN}
  vBias = color.rb; vU = uv; vPart = int(color.g * 255. + .5);
  vec4 w = modelMatrix * vec4(transformed, 1.);
  vN = normalize(mat3(modelMatrix) * objectNormal);
  vV = cameraPosition - w.xyz;
  vec4 m = viewMatrix * w, b = projectionMatrix * vec4(m.xy, m.z + lift, 1.);
  gl_Position = projectionMatrix * m;
  gl_Position.z = b.z / b.w * gl_Position.w;
}`,
    fragmentShader: `
uniform vec3 uSun, uLit, uShade, uDeep, uRim; uniform sampler2D map, table;
varying vec2 vU; varying vec3 vN, vV; varying vec2 vBias; flat varying int vPart;
vec4 row(int i) { return texelFetch(table, ivec2(i, vPart), 0); }
// one picture of the sheet, repeating; it never reads further than its own border
vec4 picture(vec4 at) {
  vec2 size = vec2(textureSize(map, 0)), dx = dFdx(vU) * at.zw, dy = dFdy(vU) * at.zw;
  float far = max(1., max(length(dx * size), length(dy * size)) / 12.);
  return textureGrad(map, at.xy + fract(vU) * at.zw, dx / far, dy / far);
}
void main() {
  vec4 c0 = row(0), c1 = row(1), k = row(2), m = row(3), at = row(5), b = vec4(c0.rgb, 1.);
  vec3 tint = c1.rgb; float vol = c0.a, sheen = c1.a, rimK = m.x, sun = m.y, deepK = m.z;
  if (at.z > 0.) b *= picture(at);
  #ifdef CUT
  if (m.w > 0.) { if (b.a < .5) discard; b.rgb /= b.a; }
  #endif
  b.rgb *= mix(vec3(1.), row(4).rgb, vBias.y);
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 v = normalize(vV);
  float d = dot(n, uSun) * .5 + .5 + (vBias.x - .5) * 1.2;
  float a = max(k.y, fwidth(d) * .75);
  float s = mix(smoothstep(k.x - a, k.x + a, d), 1., k.z);
  float s2 = mix(smoothstep(k.x - .26 - a, k.x - .26 + a, d), 1., max(k.z, 1. - deepK));
  vec3 c = b.rgb * mix(mix(uDeep * tint, uShade * tint, s2), mix(uLit, vec3(1.), sun), s);
  float lit = smoothstep(k.x, k.x + .34, d);
  c *= mix(vec3(1.), mix(mix(vec3(1.), uShade * tint, .42), vec3(1.), lit), vol * s);
  float h = dot(n, normalize(uSun + v));
  c += sheen * s * smoothstep(.86, .985, h);
  c = mix(c, b.rgb + vec3(.32), k.w * s * smoothstep(.955, .965, h));
  c += uRim * b.rgb * smoothstep(.62, .68, (1. - max(dot(n, v), 0.)) * (.55 + .45 * s)) * rimK * s * smoothstep(-.7, -.1, n.y);
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,
  });
}

/**
 * Hair without a texture. Every lock has its own uv (x across, y root to tip) and an id, from which the
 * shine ring, the light streaks, the strand-shaped shade and the thin lines are drawn, sharp at any zoom.
 */
export function makeHair(o: ToonOptions) {
  const head = o.head ?? [0, 1.581, -0.009];
  // `end` names the colour itself: the ends take the hair's own light and shade over into it
  const tip = new THREE.Color(o.tip ?? "#fff");
  if (o.end) { const from = new THREE.Color(o.color ?? "#e07a4c"), to = new THREE.Color(o.end); tip.setRGB(to.r / from.r, to.g / from.g, to.b / from.b); }
  return new THREE.ShaderMaterial({
    name: "hair",
    vertexColors: true,
    uniforms: {
      ...light, base: color(o.color ?? "#e07a4c"), lite: color(o.lite ?? "#ee9a6e"), glow: color(o.glow ?? "#fbd0a8"),
      shade: color(o.shade ?? "#b9583a"), deep: color(o.deepest ?? "#96452b"), line: color(o.line ?? "#914734"),
      tip: { value: tip }, more: { value: new THREE.Vector4(o.tipK ?? 0, o.ring ?? 1, o.lineK ?? 1, o.lines ?? 4) }, edge: { value: o.edge ?? 0.36 }, inner: { value: o.inner ?? 0 }, softK: { value: new THREE.Vector3(o.soft ?? 0, o.hair && o.rim || 0, o.sideK ?? 0.42) },
      marks: { value: o.marks ?? 0 }, head: { value: new THREE.Vector3(head[0], head[1], head[2]) },
    },
    vertexShader: `${PARS}
varying vec2 vU; varying vec3 vN, vC, vP, vQ;
void main() {${SKIN}
  vC = color.rgb; vU = uv;
  vec4 w = modelMatrix * vec4(transformed, 1.);
  vP = w.xyz; vQ = vP - modelMatrix[3].xyz; vN = normalize(mat3(modelMatrix) * objectNormal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,
    fragmentShader: `
uniform vec3 uSun, base, lite, glow, shade, deep, line, head, tip; uniform float edge, inner, marks; uniform vec4 more; uniform vec3 softK; uniform vec3 uRim;
varying vec2 vU; varying vec3 vN, vC, vP, vQ;
float h1(float x) { return fract(sin(x * 127.1) * 43758.5453); }
float n1(float x) { float i = floor(x), f = fract(x); return mix(h1(i), h1(i + 1.), f * f * (3. - 2. * f)); }
void main() {
  float id = floor(vC.b * 255. + .5) * .731 + floor(vU.x) * 3.7, a = fract(vU.x), t = vU.y, w = fwidth(vU.x);
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  // lines = 0 is the calm version: no strands, no streaks, one clean edge between the tones
  float busy = min(more.w, 1.), side = min(a, 1. - a);
  float st = mix(.5, n1(a * 5. + id * 11.), busy), fi = mix(.5, n1(a * 11. + id * 5.), busy);
  float d = dot(n, uSun) * .5 + .5 + (vC.r - .5) * 1.1 + (st - .5) * .16 + (fi - .5) * .05;
  vec3 c = mix(base, lite, smoothstep(.45, .95, t) * .22 + (st - .5) * .3);
  c = mix(c, shade, (1. - smoothstep(.0, .20, side)) * softK.z * (1. - smoothstep(.0, .05, .05 - t)) + (h1(id + 9.) - .5) * mix(.07, .22, busy));
  float aa = max(max(.012, softK.x), fwidth(d)), s = smoothstep(edge - aa, edge + aa, d), s2 = smoothstep(edge - .20 - aa, edge - .20 + aa, d);
  c = mix(mix(deep, shade, s2), c, s);
  // long soft streaks of light, and ends that take on the tip colour (or a little more shade)
  float t0 = .22 + .3 * h1(id + 13.), soft = n1(a * 4. + id * 3.);
  float streak = smoothstep(.50, .60, soft) * smoothstep(t0, t0 + .16, t) * smoothstep(t0 + .62, t0 + .36, t) * (1. - inner) * busy;
  c = mix(c, lite, streak * .75 * s);
  c = mix(c, glow, smoothstep(.68, .76, soft) * streak * .38 * s);
  if (more.x > 0.) c = mix(mix(c, c * tip, smoothstep(.35, 1., t) * more.x), shade, (1. - smoothstep(edge, edge + .30, d)) * .30 * s);
  else c = mix(c, shade, smoothstep(.70, 1., t) * .35 * s);
  // the ring: a band round the crown whose lower rim is cut into teeth by the strands
  vec3 q = vQ - head; float el = atan(q.y, length(q.xz));
  float z = abs(fract(a * (1.6 + floor(h1(id) * 2.)) + h1(id + 2.)) - .5) * 2.;
  float lo = .62 - .17 * z - .05 * fi + .05 * h1(id + 4.), hi = .80 + .06 * z - .07 * st, ae = fwidth(el) * 1.2 + .004;
  float ring = smoothstep(lo - ae, lo + ae, el) * smoothstep(hi + ae, hi - ae, el) * s * mix(1., smoothstep(-.35, .1, n.z), busy) * (1. - inner) * more.y;
  c = mix(c, lite, ring * .85);
  float lo2 = lo + .055, hi2 = hi - .045;
  c = mix(c, glow, smoothstep(lo2 - ae, lo2 + ae, el) * smoothstep(hi2 + ae, hi2 - ae, el) * ring * smoothstep(.45, .6, st) * .9);
  // brush marks: light ones that swell and taper below the crown, thin dark ones that rise from the ends
  for (int i = 0; i < 3; i++) {
    float k = float(i); if (marks <= 0.) break;
    float x = .20 + .28 * k + .14 * (h1(id + k * 7.) - .5) + .02 * sin(t * 4. + id + k), t0 = .13 + .10 * h1(id + k * 3.), t1 = t0 + .20 + .22 * h1(id + k * 5.);
    float g = (.030 + .035 * h1(id + k * 2.)) * sin(3.14159 * clamp((t - t0) / (t1 - t0), 0., 1.));
    c = mix(c, lite, smoothstep(g + w, g - w, abs(a - x)) * step(.002, g) * s * marks);
    float top = .46 + .26 * h1(id + k * 11.);
    g = .027 * clamp((t - top) / (1. - top), 0., 1.);
    c = mix(c, shade, smoothstep(g + w, g - w, abs(a - x - .13)) * step(.001, g) * step(.5, h1(id + k * 13.)) * .65 * marks);
  }
  // the long edges of every lock, and a few strand lines that taper away
  float px = 1. / w, wide = mix(.9, .5, t) * smoothstep(8., 30., px);
  c = mix(c, line, (1. - smoothstep(wide, wide + 1., side * px)) * .55 * mix(1., more.z, .6) * busy);
  for (int i = 0; i < 4; i++) {
    float k = float(i); if (k >= more.w) break;
    float x = .17 + .22 * k * (more.w < 3. ? 1.6 : 1.) + .15 * (h1(id + k * 7.) - .5), r0 = .6 * h1(id + k * 3.), r1 = r0 + .25 + .4 * h1(id + k * 9.);
    float g = sin(3.14159 * clamp((t - r0) / (r1 - r0), 0., 1.)) * 1.25;
    x += .05 * sin(t * 5. + id);
    c = mix(c, line, (1. - smoothstep(g, g + .9, abs(a - x) * px)) * step(.05, g) * .62 * more.z * smoothstep(9., 30., px));
  }
  float nv = max(dot(n, normalize(cameraPosition - vP)), 0.);
  c += uRim * smoothstep(.60, .78, 1. - nv) * (.35 + .65 * s) * softK.y * .45;
  gl_FragColor = vec4(c, 1.);
  #include <colorspace_fragment>
}`,
  });
}

/** Line shell for a whole character in one draw. `back` sinks it in metres, so only gaps deeper than that show a line. */
export function makeInk({ px, back, outer, own = 0 }: { px: number; back: number; outer?: string; own?: number }) {
  return new THREE.ShaderMaterial({
    name: "ink",
    side: THREE.BackSide,
    defines: outer ? { OUTER: 1 } : {},
    uniforms: { ...light, outer: color(outer ?? "#000"), own: { value: own }, back: { value: back }, px: { value: px } },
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
uniform vec3 outer, uLit; uniform float own; varying vec3 vK;
void main() {
  #ifdef OUTER
  vec3 c = mix(outer, pow(vK, vec3(2.2)), own);
  #else
  vec3 c = pow(vK, vec3(2.2));
  #endif
  gl_FragColor = vec4(c * uLit, 1.);
  #include <colorspace_fragment>
}`,
  });
}
