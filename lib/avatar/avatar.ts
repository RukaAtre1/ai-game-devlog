import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { VRMLoaderPlugin, VRMUtils, type VRM, type VRMHumanBoneName } from "@pixiv/three-vrm";
import { makeHair, makeInk, makeToon, type ToonOptions } from "./toon";

export type Mood = "neutral" | "happy" | "surprised" | "angry";
const MOODS = ["happy", "surprised", "angry"] as const;

/** Line widths are stored as 0..1 bytes; 0.7 stands for a normal line. */
const WIDTH = 1 / 0.7;

/** The line shells of many parts, joined so they cost one draw. */
function joinShells(meshes: THREE.SkinnedMesh[]) {
  return mergeGeometries(meshes.map((mesh) => shell(mesh.geometry)));
}

/** Copies the faces that carry a line, with the direction each corner moves out in. */
function shell(source: THREE.BufferGeometry) {
  const from = source.attributes, out = from._ink, normal = new Int8Array(out.count * 3);
  for (let i = 0; i < out.count; i++) {
    normal[i * 3] = Math.round(out.getX(i) * 127);
    normal[i * 3 + 1] = Math.round(out.getY(i) * 127);
    normal[i * 3 + 2] = Math.round(out.getZ(i) * 127);
  }
  const index = source.index!, lined: number[] = [];
  const hasLine = (i: number) => from._inkc.getW(i) > 0 || from._tone.getW(i) > 0;
  for (let i = 0; i < index.count; i += 3) {
    const a = index.getX(i), b = index.getX(i + 1), c = index.getX(i + 2);
    if (hasLine(a) || hasLine(b) || hasLine(c)) lined.push(a, b, c);
  }
  const g = new THREE.BufferGeometry();
  g.setIndex(lined);
  g.setAttribute("position", from.position);
  g.setAttribute("normal", new THREE.BufferAttribute(normal, 3, true));
  g.setAttribute("skinIndex", from.skinIndex);
  g.setAttribute("skinWeight", from.skinWeight);
  g.setAttribute("inkc", from._inkc);
  g.setAttribute("tone", from._tone);
  return g;
}

/** Loads a character built from its 2D sheet, draws it like the sheet, and gives it idle, walk and moods. */
export async function loadAvatar(url: string, onProgress?: (e: ProgressEvent) => void) {
  const loader = new GLTFLoader();
  loader.register((parser) => new VRMLoaderPlugin(parser));
  const gltf = await loader.loadAsync(url, onProgress);
  const vrm = gltf.userData.vrm as VRM;
  const stand = gltf.userData.stand as Record<string, [number, number, number, number]>;

  const meshes: THREE.SkinnedMesh[] = [], still: THREE.SkinnedMesh[] = [];
  vrm.scene.traverse((o) => { if ((o as THREE.SkinnedMesh).isSkinnedMesh) meshes.push(o as THREE.SkinnedMesh); });
  const fills = new Map<string, THREE.Material>();
  const inks = [makeInk({ px: 1.5 * WIDTH, back: 0.0011 }), makeInk({ px: 2.5 * WIDTH, back: 0.035, outer: "#2e1613" })];
  const addLines = (mesh: THREE.SkinnedMesh, geometry: THREE.BufferGeometry) => {
    for (const ink of inks) {
      const line = new THREE.SkinnedMesh(geometry, ink);
      line.morphTargetInfluences = mesh.morphTargetInfluences;
      line.morphTargetDictionary = mesh.morphTargetDictionary;
      line.bind(mesh.skeleton, mesh.bindMatrix);
      line.frustumCulled = false;
      mesh.parent!.add(line);
    }
  };
  for (const mesh of meshes) {
    const source = mesh.material as THREE.MeshBasicMaterial;
    const options = source.userData.toon as ToonOptions;
    let fill = fills.get(source.name);
    if (!fill) {
      if (source.map) source.map.anisotropy = 8;
      fill = options.hair ? makeHair(options) : makeToon({ ...options, map: source.map });
      fills.set(source.name, fill);
    }
    mesh.material = fill;
    mesh.frustumCulled = false;
    mesh.geometry.setAttribute("color", mesh.geometry.attributes._tone);
    if (!mesh.geometry.morphAttributes.position) still.push(mesh);
    else if (!options.noink) {
      // the face moves, so its line moves with it
      const g = shell(mesh.geometry);
      g.morphAttributes = mesh.geometry.morphAttributes;
      g.morphTargetsRelative = mesh.geometry.morphTargetsRelative;
      addLines(mesh, g);
    }
  }
  addLines(still[0], joinShells(still));

  const bone = (name: VRMHumanBoneName) => vrm.humanoid.getNormalizedBoneNode(name)!;
  const rest = new Map(Object.entries(stand).map(([name, q]) => [name, new THREE.Quaternion(...q)]));
  const euler = new THREE.Euler(), none = new THREE.Quaternion(), down = new THREE.Vector3();
  const turn = (name: VRMHumanBoneName, x: number, y = 0, z = 0) =>
    bone(name).quaternion.setFromEuler(euler.set(x, y, z)).multiply(rest.get(name) ?? none);

  // The thighs push the skirt out: front folds follow a leg that comes forward, back folds one that goes behind.
  const folds: { node: THREE.Object3D; angle: number }[] = [];
  vrm.scene.traverse((o) => {
    const n = /^skirtlift(\d+)$/.exec(o.name);
    if (n) folds.push({ node: o, angle: Number(n[1]) * Math.PI / 5 });
  });
  const swing = (name: VRMHumanBoneName) => {
    down.set(0, -1, 0).applyQuaternion(bone(name).quaternion);
    return Math.atan2(down.z, -down.y);
  };
  function pushSkirt() {
    const left = swing("leftUpperLeg"), right = swing("rightUpperLeg"), slack = 0.22;
    for (const { node, angle } of folds) {
      const front = Math.cos(angle), side = Math.sin(angle);
      const l = left * THREE.MathUtils.clamp(0.62 + 0.6 * side, 0, 1), r = right * THREE.MathUtils.clamp(0.62 - 0.6 * side, 0, 1);
      const push = front > 0 ? Math.max(0, Math.max(l, r) - slack) : Math.min(0, Math.min(l, r) + slack);
      node.rotation.x = -push * Math.min(1, Math.abs(front) * 1.5);
    }
  }

  const joints = [...(vrm.springBoneManager?.joints ?? [])];
  const hips = bone("hips").position.y;
  let time = 0, gait = 0, phase = 0, nextBlink = 2, blink = 0;

  function update(dt: number, { walk = false, mood = "neutral" }: { walk?: boolean; mood?: Mood } = {}) {
    time += dt;
    gait = THREE.MathUtils.damp(gait, walk ? 1 : 0, 5, dt);
    phase += dt * 5.2;
    const s = Math.sin(phase) * gait, c = Math.cos(phase) * gait, breath = Math.sin(time * 1.7), idle = 1 - gait;
    const gust = Math.max(0, 0.1 * (0.5 + 0.5 * Math.sin(time * 0.9) + 0.25 * Math.sin(time * 2.3 + 1)));
    for (const joint of joints) {
      joint.settings.gravityDir.set(0.922, -0.215, -0.322);
      joint.settings.gravityPower = gust * (joint.bone.name.startsWith("skirt") ? 0.35 : 1);
    }
    bone("hips").position.y = hips + Math.abs(c) * 0.01 - 0.006 * gait + breath * 0.0012;
    turn("hips", 0, s * 0.05);
    turn("spine", 0.006 * breath + 0.015 * gait, -s * 0.04);
    turn("chest", 0.01 * breath, -s * 0.04, 0.004 * Math.sin(time * 0.8));
    turn("neck", -0.006 * breath);
    turn("head", -0.008 * breath + 0.01 * Math.sin(time * 0.6), 0.035 * Math.sin(time * 0.45) * idle + s * 0.02, 0.01 * Math.sin(time * 0.5));
    turn("leftUpperArm", s * 0.22, 0, 0.01 * breath);
    turn("rightUpperArm", -s * 0.22, 0, -0.01 * breath);
    turn("leftLowerArm", 0, -Math.max(0, -s) * 0.25);
    turn("rightLowerArm", 0, Math.max(0, s) * 0.25);
    turn("leftHand", 0);
    turn("rightHand", 0);
    turn("leftUpperLeg", -s * 0.3);
    turn("rightUpperLeg", s * 0.3);
    turn("leftLowerLeg", Math.max(0, c) * 0.5);
    turn("rightLowerLeg", Math.max(0, -c) * 0.5);
    turn("leftFoot", -0.1 * c);
    turn("rightFoot", 0.1 * c);
    pushSkirt();
    if (time > nextBlink) {
      blink += dt / 0.16;
      if (blink >= 1) { blink = 0; nextBlink = time + 2 + Math.random() * 3.5; }
    }
    const face = vrm.expressionManager!;
    for (const name of MOODS) face.setValue(name, THREE.MathUtils.damp(face.getValue(name) ?? 0, name === mood ? 1 : 0, 9, dt));
    face.setValue("blink", mood === "happy" ? 0 : Math.sin(Math.PI * blink));
    vrm.update(dt);
  }

  // Put her in her standing pose before the springs take their first step.
  update(0);
  vrm.scene.updateMatrixWorld(true);
  vrm.springBoneManager?.reset();

  return {
    vrm, update,
    dispose() {
      for (const material of fills.values()) (material as THREE.ShaderMaterial).uniforms.map?.value?.dispose();
      VRMUtils.deepDispose(vrm.scene);
    },
  };
}
