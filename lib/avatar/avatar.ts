import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { VRMLoaderPlugin, VRMUtils, type VRM, type VRMHumanBoneName } from "@pixiv/three-vrm";
import { groupBySheet, makeHair, makeInk, makeToon, type Tone, type ToonOptions } from "./toon";

export type Mood = "neutral" | "happy" | "surprised" | "angry";
const MOODS = ["happy", "surprised", "angry"] as const;

/** Line widths are stored as 0..1 bytes; 0.7 stands for a normal line. */
const WIDTH = 1 / 0.7;

/** Copies one attribute of many parts into a single one. */
function joinAttribute(list: (THREE.BufferAttribute | THREE.InterleavedBufferAttribute)[]) {
  const first = list[0], size = first.itemSize, Store = first.array.constructor as new (n: number) => THREE.TypedArray;
  const out = new THREE.BufferAttribute(new Store(list.reduce((n, a) => n + a.count, 0) * size), size, first.normalized);
  let at = 0;
  for (const from of list) for (let i = 0; i < from.count; i++, at++)
    for (let k = 0; k < size; k++) out.setComponent(at, k, from.getComponent(i, k));
  return out;
}

/**
 * Joins parts that hang on the same skeleton into one geometry, with one group of faces for each material.
 * tone.g then holds the part's row in its material's table.
 */
function join(parts: { mesh: THREE.SkinnedMesh; row: number; material: number }[]) {
  parts.sort((a, b) => a.material - b.material);
  const from = parts.map(({ mesh }) => mesh.geometry), g = new THREE.BufferGeometry(), faces: number[] = [];
  const pick = (name: string) => joinAttribute(from.map((p) => p.attributes[name]));
  for (const name of ["position", "normal", "uv", "skinIndex", "skinWeight"]) g.setAttribute(name, pick(name));
  g.setAttribute("color", pick("_tone"));
  g.setAttribute("inkc", pick("_inkc"));
  g.setAttribute("move", pick("_ink"));
  let vertex = 0;
  parts.forEach(({ row, material }, i) => {
    const index = from[i].index!, count = from[i].attributes.position.count, start = faces.length;
    for (let k = 0; k < index.count; k++) faces.push(index.getX(k) + vertex);
    for (let k = 0; k < count; k++) g.attributes.color.setY(vertex + k, row / 255);
    const last = g.groups.at(-1);
    if (last?.materialIndex === material) last.count += index.count;
    else g.addGroup(start, index.count, material);
    vertex += count;
  });
  g.setIndex(faces);
  const morphs = from[0].morphAttributes.position;
  if (morphs) {
    g.morphAttributes.position = morphs.map((_, m) => joinAttribute(from.map((p) => p.morphAttributes.position[m])));
    g.morphTargetsRelative = from[0].morphTargetsRelative;
  }
  return g;
}

/** The faces that carry a line. Shares the joined geometry's data; its normals are the way each corner moves out. */
function shell(from: THREE.BufferGeometry) {
  const { position, skinIndex, skinWeight, inkc, color: tone, move } = from.attributes, index = from.index!, lined: number[] = [];
  const hasLine = (i: number) => inkc.getW(i) > 0 || tone.getW(i) > 0;
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i), b = index.getX(i + 1), c = index.getX(i + 2);
    if (hasLine(a) || hasLine(b) || hasLine(c)) lined.push(a, b, c);
  }
  const g = new THREE.BufferGeometry();
  g.setIndex(lined);
  for (const [name, data] of Object.entries({ position, normal: move, skinIndex, skinWeight, inkc, tone })) g.setAttribute(name, data);
  g.morphAttributes = from.morphAttributes;
  g.morphTargetsRelative = from.morphTargetsRelative;
  return g;
}

/** Loads a character built from its 2D sheet, draws it like the sheet, and gives it idle, walk and moods. */
export async function loadAvatar(url: string, onProgress?: (e: ProgressEvent) => void) {
  const loader = new GLTFLoader();
  loader.register((parser) => new VRMLoaderPlugin(parser));
  const gltf = await loader.loadAsync(url, onProgress);
  const vrm = gltf.userData.vrm as VRM;
  // stand: turns the stored T-pose into the modelled stance. pose: how she likes to stand, on top of that.
  const { stand, pose = {}, outer = "#2e1613", ink = [1.5, 0.0011, 2.5, 0], tone, bounce = 0, wave, waddle = 0 } = gltf.userData as {
    stand: Record<string, [number, number, number, number]>; pose?: Record<string, [number, number, number]>; outer?: string;
    /** Inner line: width, how deep a gap must be to show one. Outer line: width, how much of the surface's own ink it takes on. */
    ink?: [number, number, number, number];
    /** The light she was painted for. */
    tone?: Tone;
    /** A lively one: how high she bounces on her toes while she stands, in metres, and which raised hand waves now and then. */
    bounce?: number; wave?: "left" | "right";
    /** How much further her hips roll with every step, in radians: a short, round one waddles, arms out and hands closed. */
    waddle?: number;
  };

  const meshes: THREE.SkinnedMesh[] = [];
  vrm.scene.traverse((o) => { if ((o as THREE.SkinnedMesh).isSkinnedMesh) meshes.push(o as THREE.SkinnedMesh); });
  const inks = [makeInk({ px: ink[0] * WIDTH, back: ink[1] }), makeInk({ px: ink[2] * WIDTH, back: 0.035, outer, own: ink[3] })];

  // Cloth and skin share one look for every sheet of pictures; each kind of hair has its own.
  const looks = [...new Map(meshes.map((mesh) => {
    const { name, map, userData } = mesh.material as THREE.MeshBasicMaterial;
    return [name, { name, options: { ...userData.toon, map } as ToonOptions }];
  })).values()];
  const cloth = groupBySheet(looks.filter(({ options }) => !options.hair)), locks = looks.filter(({ options }) => options.hair);
  const toons = cloth.map((group) => makeToon(group.map(({ options }) => options)));
  const variant = (toon: THREE.ShaderMaterial, side: THREE.Side, lift: number) => {
    const material = toon.clone();
    material.uniforms = { ...toon.uniforms, lift: { value: lift } };
    material.side = side;
    return material;
  };
  const hair = locks.map(({ options }) => makeHair(options));
  /** Where a look is found: its row in the table, and its place in the list of materials below. */
  const places = new Map([
    ...cloth.flatMap((group, sheet) => group.map(({ name, options }, row) => [name, { row, material: sheet * 2 + (options.two ? 1 : 0) }] as const)),
    ...locks.map(({ name }, i) => [name, { row: 0, material: cloth.length * 2 + i }] as const),
  ]);

  /** Replaces parts by one mesh and its two line shells. */
  const draw = (group: THREE.SkinnedMesh[], lift: number) => {
    const first = group[0], geometry = join(group.map((mesh) => ({ mesh, ...places.get((mesh.material as THREE.Material).name)! })));
    const add = (g: THREE.BufferGeometry, material: THREE.Material | THREE.Material[]) => {
      const mesh = new THREE.SkinnedMesh(g, material);
      if (g.morphAttributes.position) {
        // the face's moods write into the first part's list
        mesh.morphTargetInfluences = first.morphTargetInfluences;
        mesh.morphTargetDictionary = first.morphTargetDictionary;
      }
      mesh.bind(first.skeleton, first.bindMatrix);
      mesh.frustumCulled = false;
      first.parent!.add(mesh);
    };
    add(geometry, [...toons.flatMap((toon) => [variant(toon, THREE.FrontSide, lift), variant(toon, THREE.DoubleSide, lift)]), ...hair]);
    const lines = shell(geometry);
    if (lines.index!.count) for (const ink of inks) add(lines, ink);
    for (const mesh of group) {
      mesh.removeFromParent();
      mesh.geometry.dispose();
    }
  };
  // Heel and toe of each sole, seen from its ankle in the stored T-pose.
  const soles = Object.fromEntries((["left", "right"] as const).map((side) => {
    const foot = vrm.humanoid.getRawBoneNode(`${side}Foot`)!, ankle = foot.getWorldPosition(new THREE.Vector3());
    const under: THREE.Vector3[] = [];
    for (const { geometry: { attributes: { position, skinIndex, skinWeight } }, skeleton } of meshes) {
      const own = skeleton.bones.indexOf(foot as THREE.Bone);
      for (let i = 0; i < position.count; i++)
        if (skinIndex.getX(i) === own && skinWeight.getX(i) > 0.5) under.push(new THREE.Vector3().fromBufferAttribute(position, i).sub(ankle));
    }
    const low = Math.min(...under.map((p) => p.y)), flat = under.filter((p) => p.y < low + 0.012).sort((a, b) => a.z - b.z);
    return [side, [flat[0], flat.at(-1)!]];
  })) as Record<"left" | "right", THREE.Vector3[]>;
  const moves = (mesh: THREE.SkinnedMesh) => Boolean(mesh.geometry.morphAttributes.position);
  draw(meshes.filter((mesh) => !moves(mesh)), 0);
  draw(meshes.filter(moves), 0.0012);
  for (const { options } of looks) options.map?.dispose();

  const bone = (name: VRMHumanBoneName) => vrm.humanoid.getNormalizedBoneNode(name)!;
  const rest = new Map(Object.entries(stand).map(([name, q]) => [name, new THREE.Quaternion(...q)]));
  const euler = new THREE.Euler(), none = new THREE.Quaternion(), still0 = [0, 0, 0];
  let ease = 1;   // how much of her standing pose shows; it fades out while she walks
  const turn = (name: VRMHumanBoneName, x: number, y = 0, z = 0) => {
    const p = pose[name] ?? still0;
    bone(name).quaternion.setFromEuler(euler.set(x + p[0] * ease, y + p[1] * ease, z + p[2] * ease)).multiply(rest.get(name) ?? none);
  };

  // Skirt folds, wings, tail and cat ears are extra joints beside the human skeleton.
  const folds: { node: THREE.Object3D; angle: number }[] = [], tail: THREE.Object3D[] = [];
  const ears: { node: THREE.Object3D; side: number; next: number; flick: number }[] = [];
  const wings: { node: THREE.Object3D; side: number; tip: boolean }[] = [];
  vrm.scene.traverse((o) => {
    const [, kind, id] = /^(skirtlift|tail|wing[LR]|ear[LR])(\d+)$/.exec(o.name) ?? [];
    if (kind === "skirtlift") folds.push({ node: o, angle: Number(id) * Math.PI / 5 });
    else if (kind === "tail") tail[Number(id)] = o;
    else if (kind?.startsWith("ear")) ears.push({ node: o, side: kind === "earL" ? 1 : -1, next: kind === "earL" ? 1.4 : 3.1, flick: 1 });
    else if (kind) wings.push({ node: o, side: kind === "wingL" ? 1 : -1, tip: id === "1" });
  });

  // Where a leg's knee and heel are, seen from the hip joint.
  const knee = new THREE.Vector3(), heel = new THREE.Vector3(), sole = new THREE.Vector3(), whole = new THREE.Quaternion();
  const leg = (side: "left" | "right") => {
    knee.copy(bone(`${side}LowerLeg`).position).applyQuaternion(bone(`${side}UpperLeg`).quaternion);
    heel.copy(bone(`${side}Foot`).position).applyQuaternion(bone(`${side}LowerLeg`).quaternion)
      .applyQuaternion(bone(`${side}UpperLeg`).quaternion).add(knee);
    // down to the lowest corner of her sole, so that no shoe sinks into the ground
    whole.copy(bone("hips").quaternion).multiply(bone(`${side}UpperLeg`).quaternion).multiply(bone(`${side}LowerLeg`).quaternion).multiply(bone(`${side}Foot`).quaternion);
    const ankle = sole.copy(heel).applyQuaternion(bone("hips").quaternion).y;
    const length = -ankle - Math.min(...soles[side].map((corner) => sole.copy(corner).applyQuaternion(whole).y));
    const k = Math.atan2(knee.z, -knee.y), h = Math.atan2(heel.z, -heel.y);
    return { front: Math.max(k, h), back: Math.min(k, h), length };
  };

  // The legs push the skirt out: front folds follow a knee that comes forward, back folds a heel that kicks up behind.
  // The front hangs close to the shins, so it gives way almost at once. The back has more room.
  function pushSkirt(left: ReturnType<typeof leg>, right: ReturnType<typeof leg>) {
    for (const { node, angle } of folds) {
      const front = Math.cos(angle), side = Math.sin(angle), way = front > 0 ? "front" : "back";
      const l = left[way] * THREE.MathUtils.clamp(0.62 + 0.6 * side, 0, 1), r = right[way] * THREE.MathUtils.clamp(0.62 - 0.6 * side, 0, 1);
      const push = front > 0 ? Math.max(0, Math.max(l, r) - 0.04) : Math.min(0, Math.min(l, r) + 0.22);
      node.rotation.x = -push * Math.min(1, Math.abs(front) * 1.5);
    }
  }

  // Fingers take the shape of her standing pose and hang loose, a little bent, while she walks.
  const fingers = Object.keys(pose).filter((name) => /(Thumb|Index|Middle|Ring|Little)/.test(name))
    .map((name) => ({ name: name as VRMHumanBoneName, bend: name.includes("Thumb") ? 0 : name.startsWith("left") ? -0.24 - waddle * 6 : 0.24 + waddle * 6 }));

  const joints = [...(vrm.springBoneManager?.joints ?? [])];
  const hips = bone("hips").position.y, middle = bone("hips").position.x, legs = Math.max(leg("left").length, leg("right").length);
  let time = 0, gait = 0, phase = 0, nextBlink = 2, blink = 0, spread = 0, facing: number | null = null;
  // The tail follows a turn late: every joint chases the one before it.
  const trail = tail.map(() => 0), ahead = new THREE.Vector3();

  function update(dt: number, { walk = false, mood = "neutral" }: { walk?: boolean; mood?: Mood } = {}) {
    time += dt;
    gait = THREE.MathUtils.damp(gait, walk ? 1 : 0, 5, dt);
    phase += dt * 5.2;
    const s = Math.sin(phase) * gait, c = Math.cos(phase) * gait, breath = Math.sin(time * 1.7), idle = 1 - gait;
    ease = idle;
    const hop = bounce * idle * Math.max(0, Math.sin(time * 5)) * THREE.MathUtils.smoothstep(Math.sin(time * 0.8 - 0.6), 0, 0.5);
    const hello = 0.26 * idle * Math.sin(Math.PI * THREE.MathUtils.clamp((time % 6.5 - 1) / 2, 0, 1)) * Math.sin(time * 10);
    for (const { name, bend } of fingers) turn(name, 0, 0, bend * (1 - ease));
    const gust = Math.max(0, 0.1 * (0.5 + 0.5 * Math.sin(time * 0.9) + 0.25 * Math.sin(time * 2.3 + 1)));
    for (const joint of joints) {
      const name = joint.bone.name;
      if (name.startsWith("sleeve")) {
        // wide sleeves hang from a raised arm
        joint.settings.gravityDir.set(gust, -1, -gust * 0.35).normalize();
        joint.settings.gravityPower = 1;
        continue;
      }
      // a side wind while she stands, air from the front while she walks
      const air = gust * idle + 0.11 * gait * (1 + 0.35 * Math.sin(phase * 2 - 1.2));
      joint.settings.gravityDir.set(0.922 * idle + 0.16 * s, -0.215, -0.322 * idle - gait).normalize();
      joint.settings.gravityPower = air * (name.startsWith("skirt") ? 0.35 : 1);
    }
    // her weight goes over the standing leg, and the shoulders answer the hips
    turn("hips", 0, s * 0.06, -c * (0.045 + waddle));
    turn("spine", 0.006 * breath + 0.015 * gait, -s * 0.05, c * (0.04 + waddle * 0.4));
    turn("chest", 0.01 * breath, -s * 0.05, 0.004 * Math.sin(time * 0.8) + c * 0.022);
    turn("neck", -0.006 * breath, s * 0.02, -c * 0.012);
    turn("head", -0.008 * breath + 0.01 * Math.sin(time * 0.6), 0.035 * Math.sin(time * 0.45) * idle + s * 0.02, 0.01 * Math.sin(time * 0.5));
    turn("leftUpperArm", s * 0.22, 0, 0.01 * breath + waddle * 1.6 * gait);
    turn("rightUpperArm", -s * 0.22, 0, -0.01 * breath - waddle * 1.6 * gait);
    turn("leftLowerArm", 0, -Math.max(0, -s) * 0.25, wave === "left" ? hello : 0);
    turn("rightLowerArm", 0, Math.max(0, s) * 0.25, wave === "right" ? hello : 0);
    turn("leftHand", 0);
    turn("rightHand", 0);
    turn("leftUpperLeg", -s * 0.3);
    turn("rightUpperLeg", s * 0.3);
    turn("leftLowerLeg", Math.max(0, c) * 0.5);
    turn("rightLowerLeg", Math.max(0, -c) * 0.5);
    // the standing foot rolls flat, the swinging one lifts its toe
    turn("leftFoot", 0.3 * s * Math.max(0, -c) - 0.42 * Math.max(0, c) + hop * 9);
    turn("rightFoot", -0.3 * s * Math.max(0, c) - 0.42 * Math.max(0, -c) + hop * 9);
    // she stands on whichever foot is lower
    const left = leg("left"), right = leg("right");
    bone("hips").position.y = hips - legs + Math.max(left.length, right.length) + breath * 0.0012;
    bone("hips").position.x = middle - c * 0.012;
    pushSkirt(left, right);
    // wings breathe with her and open when she is moved; the tail sways from root to tip
    spread = THREE.MathUtils.damp(spread, mood === "neutral" ? 0 : 1, 5, dt);
    for (const { node, side, tip } of wings) {
      const beat = Math.sin(time * 1.7 - (tip ? 1.1 : 0.3)) * (0.022 + 0.02 * spread) + 0.05 * gait * Math.sin(phase * 2 - (tip ? 1 : 0));
      node.rotation.set(0, side * (beat - spread * (tip ? 0.1 : 0.14)), side * (beat * 0.6 + spread * (tip ? 0.05 : 0.16)));
    }
    vrm.scene.getWorldDirection(ahead);
    const way = Math.atan2(ahead.x, ahead.z), turned = facing === null || dt <= 0 ? 0 : Math.atan2(Math.sin(way - facing), Math.cos(way - facing)) / dt;
    facing = way;
    tail.forEach((node, i) => {
      const lag = i * 0.55, grow = 0.25 + i / tail.length;
      trail[i] = THREE.MathUtils.damp(trail[i], i ? trail[i - 1] : THREE.MathUtils.clamp(-turned * 0.05, -0.16, 0.16), i ? 14 : 6, dt);
      // one sway for every step pair, half a beat behind the hips, and a small bounce for every step
      node.rotation.set(
        0.03 * grow * Math.sin(time * 0.8 - lag) * idle + 0.022 * grow * gait * Math.sin(phase * 2 - 0.9 - lag),
        0.055 * grow * Math.sin(time * 1.1 - lag) * idle - 0.085 * grow * gait * Math.sin(phase - 0.8 - i * 0.42) + trail[i], 0);
    });
    // each ear listens for itself: a slow turn, and now and then a quick flick
    for (const ear of ears) {
      if (time > ear.next) { ear.flick = 0; ear.next = time + 2.5 + Math.random() * 5; }
      ear.flick = Math.min(1, ear.flick + dt / 0.34);
      const flick = Math.sin(Math.PI * ear.flick) * Math.sin(Math.PI * 3 * ear.flick), low = mood === "angry" ? 0.3 : mood === "surprised" ? -0.08 : 0;
      ear.node.rotation.set(-0.5 * low + 0.03 * Math.sin(time * 0.7 + ear.side), ear.side * (0.10 * Math.sin(time * 0.37 + ear.side * 1.3) + 0.25 * flick), -ear.side * (0.035 * Math.sin(time * 0.9 + ear.side) + 0.16 * flick + low));
    }
    if (time > nextBlink) {
      blink += dt / 0.16;
      if (blink >= 1) { blink = 0; nextBlink = time + 2 + Math.random() * 3.5; }
    }
    const face = vrm.expressionManager!;
    for (const name of MOODS) face.setValue(name, THREE.MathUtils.damp(face.getValue(name) ?? 0, name === mood ? 1 : 0, 9, dt));
    face.setValue("blink", mood === "happy" ? 0 : THREE.MathUtils.smoothstep(Math.sin(Math.PI * blink), 0.2, 0.8)); // half-closed lids look cross, so they pass quickly
    vrm.update(dt);
  }

  // Put her in her standing pose before the springs take their first step.
  update(0);
  vrm.scene.updateMatrixWorld(true);
  vrm.springBoneManager?.reset();

  return {
    vrm, update, tone,
    dispose() {
      for (const { uniforms } of toons) for (const texture of [uniforms.map.value, uniforms.table.value]) texture.dispose();
      VRMUtils.deepDispose(vrm.scene);
    },
  };
}
