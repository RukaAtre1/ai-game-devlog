"use client";

import { useEffect, useRef, useState } from "react";
import { MODELS, type ModelEntry } from "@/lib/models";

const views = { front: "正面", side: "侧面", back: "背面", face: "面部" };
type View = keyof typeof views;
const faces = { neutral: "平静", happy: "微笑", surprised: "惊讶", angry: "生气" };
type Face = keyof typeof faces;

/** The stage's gradient, painted inside the canvas so hair edges blend with it. */
function paintBackdrop() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const ellipse = (x: number, y: number, rx: number, ry: number, stops: [number, string][]) => {
    ctx.setTransform(rx * size, 0, 0, ry * size, x * size, y * size);
    const fill = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    for (const [at, color] of stops) fill.addColorStop(at, color);
    ctx.fillStyle = fill;
    ctx.fillRect(-x / rx, -y / ry, 1 / rx, 1 / ry);
  };
  ellipse(.5, .74, .707, 1.047, [[0, "#f8f7fe"], [.75, "#d3def0"], [1, "#b2c3e2"]]);
  return canvas;
}

function paintFloorShadow() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const fill = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  fill.addColorStop(0, "rgba(32,55,114,.34)");
  fill.addColorStop(1, "rgba(32,55,114,0)");
  ctx.fillStyle = fill;
  ctx.fillRect(0, 0, 128, 128);
  return canvas;
}

export default function ModelViewer() {
  const [model, select] = useState(MODELS[0]);
  const [linked, setLinked] = useState(false);
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      select(MODELS.find(m => m.id === id) ?? MODELS[0]);
      setLinked(true);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  return <>
    <nav className="mv-list" aria-label="选择角色">
      {MODELS.map((m) => <a key={m.id} href={"#" + m.id} aria-current={m === model ? "true" : undefined}>{m.name}</a>)}
    </nav>
    {linked && <Stage model={model} key={model.id} />}
  </>;
}

function Stage({ model }: { model: ModelEntry }) {
  const host = useRef<HTMLDivElement>(null);
  // The picture is there from the start; the 3D model only loads when asked for, so a phone never waits on it.
  const [state, setState] = useState<"picture" | "loading" | "ready" | "error">("picture");
  const [progress, setProgress] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [face, setFace] = useState<Face>("neutral");
  const [view, setView] = useState<View | null>("front");
  const [spin, setSpin] = useState(false);
  const [show, setShow] = useState(true);
  const [walk, setWalk] = useState(false);
  const values = useRef({face, spin, show, walk});
  const position = useRef<(view: View) => void>(() => {});
  useEffect(() => { values.current = { face, spin, show, walk }; }, [face, spin, show, walk]);
  useEffect(() => {
    if (!attempt) return;
    let disposed = false;
    const cleanups: (() => void)[] = [];
    setState("loading");
    setProgress(0);
    async function start() {
      const [THREE, { GLTFLoader }, { OrbitControls }, { VRMLoaderPlugin, VRMUtils, MToonMaterial }] = await Promise.all([
        import("three"), import("three/examples/jsm/loaders/GLTFLoader.js"),
        import("three/examples/jsm/controls/OrbitControls.js"), import("@pixiv/three-vrm"),
      ]);
      const el = host.current;
      if (!el || disposed) return;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);
      const lost = () => { if (!disposed) setState("error"); };
      renderer.domElement.addEventListener("webglcontextlost", lost);
      cleanups.push(() => {
        renderer.domElement.removeEventListener("webglcontextlost", lost);
        renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove();
      });
      const scene = new THREE.Scene();
      const backdrop = new THREE.CanvasTexture(paintBackdrop());
      backdrop.colorSpace = THREE.SRGBColorSpace;
      scene.background = backdrop;
      cleanups.push(() => backdrop.dispose());
      const camera = new THREE.PerspectiveCamera(28, 1, 0.02, 60);
      const controls = new OrbitControls(camera, renderer.domElement);
      cleanups.push(() => controls.dispose());
      controls.enableDamping = true;
      controls.autoRotateSpeed = 1.55;
      controls.minDistance = 0.53;
      controls.maxDistance = 9;
      controls.maxPolarAngle = Math.PI * 0.69;
      controls.addEventListener("start", () => { setSpin(false); setView(null); });
      scene.add(new THREE.HemisphereLight(0xfffaff, 0xc6c1ed, 1.22));
      const key = new THREE.DirectionalLight(0xfff4ea, 1.95);
      key.position.set(-2, 3, 4);
      const rim = new THREE.DirectionalLight(0xbad4ff, .82);
      rim.position.set(3, 1, -3);
      scene.add(key, rim);
      const onProgress = (e: ProgressEvent) => { if (!disposed && e.total) setProgress(Math.min(1, e.loaded / e.total)); };
      if (model.sheet) {
        const [{ loadAvatar }, { light, lightFrom, setTone }] = await Promise.all([import("@/lib/avatar/avatar"), import("@/lib/avatar/toon")]);
        const avatar = await loadAvatar(model.vrm, onProgress);
        if (disposed) { avatar.dispose(); return; }
        cleanups.push(() => avatar.dispose());
        setTone(avatar.tone);
        run(avatar.vrm, (dt, o) => {
          renderer.getDrawingBufferSize(light.uRes.value);
          lightFrom(camera, controls.target);
          avatar.update(dt, { walk: o.walk, mood: o.face });
        });
        return;
      }
      const loader = new GLTFLoader();
      loader.register((p) => new VRMLoaderPlugin(p));
      const gltf = await loader.loadAsync(model.vrm, onProgress);
      const v = gltf.userData.vrm as import("@pixiv/three-vrm").VRM;
      if (disposed) { VRMUtils.deepDispose(v.scene); return; }
      cleanups.push(() => VRMUtils.deepDispose(v.scene));
      const bone = (n: import("@pixiv/three-vrm").VRMHumanBoneName) => v.humanoid.getNormalizedBoneNode(n);
      for (const mat of v.materials ?? []) {
        if (!(mat instanceof MToonMaterial)) continue;
        if (mat.name.startsWith("Cast_hair")) {
          // Strand tips are cut out of flat cards. Alpha to coverage smooths the cut edges, and the
          // canvas keeps its own alpha so those edges never let the page show through. Centroid
          // sampling stops a card seen edge-on from reading past its strip of the texture.
          mat.alphaToCoverage = true;
          mat.blending = THREE.CustomBlending;
          mat.blendSrc = THREE.OneFactor;
          mat.blendDst = THREE.ZeroFactor;
          mat.blendSrcAlpha = THREE.ZeroFactor;
          mat.blendDstAlpha = THREE.OneFactor;
          const centroid = (code: string) => code.replace(
            /\bvarying (vec[23]) (vUv|vNormal|vViewPosition);/g, "centroid varying $1 $2;");
          mat.vertexShader = centroid(mat.vertexShader);
          mat.fragmentShader = centroid(mat.fragmentShader);
          for (const tex of [mat.map, mat.shadeMultiplyTexture]) {
            if (!tex) continue;
            tex.anisotropy = 8;
            tex.needsUpdate = true;
          }
        }
        if (/skin|head|mouth/i.test(mat.name)) {
          const marker = "col += totalEmissiveRadiance;";
          mat.fragmentShader = mat.fragmentShader.replace(marker,
            "#ifndef OUTLINE\ncol=mix(col,diffuseColor.rgb,0.70);\n#endif\n"+marker);
        }
      }
      let mask: import("three").Object3D | undefined;
      const accessory = model.accessory;
      if (accessory) {
        const acc = await loader.loadAsync(accessory.src);
        if (disposed) { VRMUtils.deepDispose(acc.scene); return; }
        mask = acc.scene.getObjectByName(accessory.node);
        const head = v.humanoid.getRawBoneNode("head");
        if (!mask || !head) throw new Error("找不到面具挂点");
        mask.traverse(o => {
          const mesh = o as import("three").Mesh;
          if (!mesh.isMesh) return;
          const src = mesh.material as import("three").MeshStandardMaterial;
          const ink = src.name === "Ink";
          mesh.material = new MToonMaterial({
            color: src.color.clone(), shadeColorFactor: new THREE.Color(ink ? "#090716" : "#bdb7d1"),
            shadingToonyFactor: .72, shadingShiftFactor: .05,
            parametricRimColorFactor: new THREE.Color(ink ? "#050411" : "#817f99"),
            parametricRimFresnelPowerFactor: 4,
          });
          src.dispose();
        });
        head.add(mask);
      }
      bone("leftUpperArm")?.rotation.set(0, 0, -1.22);
      bone("rightUpperArm")?.rotation.set(0, 0, 1.22);
      bone("leftLowerArm")?.rotation.set(0, -.15, 0);
      bone("rightLowerArm")?.rotation.set(0, .15, 0);
      v.humanoid.update();
      v.scene.updateMatrixWorld(true);
      v.springBoneManager?.reset();
      v.update(0);
      let time = 0, motion = 0;
      run(v, (dt, options) => {
        time += dt;
        motion = THREE.MathUtils.damp(motion, options.walk ? 1 : 0, 9, dt);
        if (mask) mask.visible = options.show;
        const gait = Math.sin(time * 6.7) * motion;
        bone("chest")!.rotation.x = Math.sin(time * 1.6) * .013;
        bone("leftUpperArm")!.rotation.x = .24 * gait;
        bone("rightUpperArm")!.rotation.x = -.24 * gait;
        bone("leftUpperLeg")!.rotation.x = -.25 * gait;
        bone("rightUpperLeg")!.rotation.x = .25 * gait;
        bone("leftLowerLeg")!.rotation.x = Math.max(0, Math.cos(time*6.7)) * .36 * motion;
        bone("rightLowerLeg")!.rotation.x = Math.max(0, -Math.cos(time*6.7)) * .36 * motion;
        for (const f of Object.keys(faces)) v.expressionManager?.setValue(f, options.face === f ? 1 : 0);
        v.expressionManager?.setValue("blink", Math.max(0, Math.sin(time * 1.38)) ** 72);
        v.update(dt);
      });

      /** Frames the character, then moves and draws it until the stage closes. */
      function run(v: import("@pixiv/three-vrm").VRM, animate: (dt: number, options: typeof values.current) => void) {
        if (!el) return;
        scene.add(v.scene);
        v.scene.updateMatrixWorld(true);
        const bounds = new THREE.Box3().setFromObject(v.scene, true);
        const height = bounds.max.y - bounds.min.y;
        const eyes = v.humanoid.getNormalizedBoneNode("leftEye")?.getWorldPosition(new THREE.Vector3()).y ?? height * .87;
        const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), new THREE.MeshBasicMaterial({
          map: new THREE.CanvasTexture(paintFloorShadow()), transparent: true, depthWrite: false,
        }));
        shadow.rotation.x = -Math.PI / 2;
        shadow.position.y = bounds.min.y;
        scene.add(shadow);
        cleanups.push(() => { shadow.geometry.dispose(); shadow.material.map?.dispose(); shadow.material.dispose(); });
        let current: View = "front";
        function frame(mode: View) {
          current = mode;
          const face = mode === "face";
          const half = Math.tan(camera.fov * Math.PI / 360);
          const width = model.width ?? 1.1;
          const distance = face ? Math.max(1, .84 / camera.aspect) * (model.face?.size ?? .51) / (2 * half)
            : Math.max(1.12 * height, width / camera.aspect) / (2 * half);
          const y = face ? model.face?.y ?? eyes + .027 : bounds.min.y + height * .51;
          controls.target.set(0, y, 0);
          camera.position.set(mode === "side" ? distance : 0, y + (face ? .01 : .14),
            mode === "side" ? 0 : mode === "back" ? -distance : distance);
          controls.update();
        }
        position.current = frame;
        function fit() {
          if (!el || !el.clientHeight) return;
          camera.aspect = el.clientWidth / el.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(el.clientWidth, el.clientHeight);
          frame(current);
        }
        const observer = new ResizeObserver(fit);
        observer.observe(el);
        cleanups.push(() => observer.disconnect());
        fit();
        setState("ready");
        const clock = new THREE.Clock();
        let raf = 0;
        function tick() {
          if (disposed) return;
          const dt = Math.min(clock.getDelta(), .04);
          controls.autoRotate = values.current.spin;
          controls.update();
          animate(dt, values.current);
          renderer.render(scene, camera);
          raf = requestAnimationFrame(tick);
        }
        cleanups.push(() => cancelAnimationFrame(raf));
        tick();
      }
    }
    start().catch((error) => {
      if (!disposed) { console.error(error); setState("error"); }
    });
    return () => { disposed = true; cleanups.reverse().forEach(fn => fn()); };
  }, [model, attempt]);

  return <><section className="mv" aria-label={model.name + "模型"}>
    <div ref={host} className="mv-stage" data-state={state}>
      {state !== "ready" && <img className="mv-poster" src={model.poster} alt={model.name + "全身"} />}
      {state === "picture" && <button className="mv-open" onClick={() => setAttempt(1)}>转动 3D 模型</button>}
      {state === "loading" && <span className="mv-open" role="status">正在载入 3D 模型 {Math.round(progress * 100)}%</span>}
      {state === "error" && <button className="mv-open" onClick={() => setAttempt(n => n + 1)}>3D 没能打开，点击重试</button>}
    </div>
    <div className="mv-tools">
      <div className="mv-role">{model.role}　/　待审</div>
      <h2>{model.name}</h2>
      <p>{model.detail}</p>
      <fieldset disabled={state !== "ready"}>
        <legend>视角</legend>
        {(Object.keys(views) as View[]).map(v => <button key={v} aria-pressed={view===v} onClick={() => {
          setSpin(false); setView(v); position.current(v);
        }}>{views[v]}</button>)}
      </fieldset>
      <fieldset disabled={state !== "ready"}>
        <legend>表情</legend>
        {(Object.keys(faces) as Face[]).map(f => <button key={f} aria-pressed={face===f} onClick={() => setFace(f)}>{faces[f]}</button>)}
      </fieldset>
      <fieldset disabled={state !== "ready"}>
        <legend>动态</legend>
        <button aria-pressed={walk} onClick={() => setWalk(!walk)}>走路</button>
        <button aria-pressed={spin} onClick={() => { setSpin(!spin); setView(null); }}>自动旋转</button>
        {model.accessory && <button aria-pressed={show} onClick={() => setShow(!show)}>{model.accessory.label}</button>}
      </fieldset>
      <small>{model.specs}</small>
    </div>
  </section>
  {model.stills && <section className="mv-stills" aria-label={model.name + "渲染图"}>
    <h3>{model.sheet ? "模型图片" : "Blender 渲染图"}</h3>
    <div>
      {model.stills.map(s => <figure key={s.src}>
        <a href={s.src}><img src={s.src} alt={model.name + s.label} loading="lazy" /></a>
        <figcaption>{s.label}</figcaption>
      </figure>)}
    </div>
    {model.sheet && <figure className="mv-sheet">
      <a href={model.sheet}><img src={model.sheet} alt={model.name + "的 2D 设定图"} loading="lazy" /></a>
      <figcaption>对照的 2D 设定图</figcaption>
    </figure>}
  </section>}</>;
}
