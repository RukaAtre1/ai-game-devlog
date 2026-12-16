"use client";

import { useEffect, useRef, useState } from "react";

type Props = { vrm: string; accessory?: { src: string; node: string; label: string } };

export default function ModelViewer({ vrm, accessory }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [progress, setProgress] = useState(0);
  const [started, setStarted] = useState(false);
  const [showAcc, setShowAcc] = useState(true);
  const accRef = useRef<{ visible: boolean } | null>(null);

  const showAccRef = useRef(true);
  useEffect(() => {
    showAccRef.current = showAcc;
    if (accRef.current) accRef.current.visible = showAcc;
  }, [showAcc]);

  useEffect(() => {
    if (!started || !host.current) return;
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      const { MeshoptDecoder } = await import("three/examples/jsm/libs/meshopt_decoder.module.js");
      const { VRMLoaderPlugin, VRMUtils, MToonMaterial } = await import("@pixiv/three-vrm");
      if (disposed || !host.current) return;
      const el = host.current;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(el.clientWidth, el.clientHeight);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(28, el.clientWidth / el.clientHeight, 0.05, 50);
      camera.position.set(0, 1.0, 4.3);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.target.set(0, 0.8, 0);
      controls.enableDamping = true;
      controls.minDistance = 0.6;
      controls.maxDistance = 6;
      scene.add(new THREE.HemisphereLight(0xffffff, 0x8899bb, 1.6));
      const key = new THREE.DirectionalLight(0xfff2e0, 2.2);
      key.position.set(1.5, 2.5, 2);
      scene.add(key);

      const loader = new GLTFLoader();
      loader.setMeshoptDecoder(MeshoptDecoder);
      loader.register((p) => new VRMLoaderPlugin(p));
      try {
        const gltf = await loader.loadAsync(vrm, (e) => e.total && setProgress(e.loaded / e.total));
        if (disposed) return;
        const v = gltf.userData.vrm;
        VRMUtils.rotateVRM0(v);
        scene.add(v.scene);
        // Relaxed standing pose instead of the bind T-pose.
        const bone = (n: string) => v.humanoid.getNormalizedBoneNode(n);
        bone("leftUpperArm")?.rotation.set(0, 0, -1.2);
        bone("rightUpperArm")?.rotation.set(0, 0, 1.2);
        bone("leftLowerArm")?.rotation.set(0, -0.15, 0);
        bone("rightLowerArm")?.rotation.set(0, 0.15, 0);
        if (accessory) {
          // Same as the game: the GLB node is authored in the raw head bone's bind space, so parent it as-is.
          const acc = await loader.loadAsync(accessory.src).catch(() => null);
          const node = acc?.scene.getObjectByName(accessory.node);
          const head = v.humanoid.getRawBoneNode("head");
          if (node && head) {
            node.traverse((o) => {
              const mesh = o as import("three").Mesh;
              if (!mesh.isMesh) return;
              const src = mesh.material as import("three").MeshStandardMaterial;
              const ink = src.name === "Ink";
              mesh.material = new MToonMaterial({
                color: src.color.clone(),
                shadeColorFactor: new THREE.Color(ink ? "#090716" : "#bdb7d1"),
                shadingToonyFactor: 0.72,
                shadingShiftFactor: 0.05,
                parametricRimColorFactor: new THREE.Color(ink ? "#050411" : "#817f99"),
                parametricRimFresnelPowerFactor: 4,
              });
              src.dispose();
            });
            head.add(node);
            node.visible = showAccRef.current;
            accRef.current = node;
          }
        }
        setState("ready");
        const clock = new THREE.Clock();
        let raf = 0;
        const tick = () => {
          raf = requestAnimationFrame(tick);
          const dt = clock.getDelta();
          controls.update();
          const t = clock.elapsedTime;
          const chest = v.humanoid.getNormalizedBoneNode("chest");
          if (chest) chest.rotation.x = Math.sin(t * 1.6) * 0.015;
          v.expressionManager?.setValue("blink", Math.max(0, Math.sin(t * 1.3) ** 64));
          v.update(dt);
          renderer.render(scene, camera);
        };
        tick();
        const onResize = () => {
          camera.aspect = el.clientWidth / el.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(el.clientWidth, el.clientHeight);
        };
        window.addEventListener("resize", onResize);
        cleanup = () => {
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", onResize);
          renderer.dispose();
          el.removeChild(renderer.domElement);
        };
      } catch {
        setState("error");
      }
    })();
    return () => {
      disposed = true;
      cleanup();
    };
  }, [started, vrm, accessory]);

  return (
    <div className="mv">
      <div ref={host} className="mv-stage">
        {state === "idle" && (
          <button className="mv-load" onClick={() => { setState("loading"); setStarted(true); }}>
            加载 3D 模型 · 可拖动旋转
          </button>
        )}
        {state === "loading" && <p className="mv-msg">加载中 {Math.round(progress * 100)}%</p>}
        {state === "error" && <p className="mv-msg">模型加载失败，请刷新重试</p>}
      </div>
      {state === "ready" && accessory && (
        <label className="mv-toggle">
          <input type="checkbox" checked={showAcc} onChange={(e) => setShowAcc(e.target.checked)} /> {accessory.label}
        </label>
      )}
    </div>
  );
}
