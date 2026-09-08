import { useEffect, useRef, useState } from "react";

// three.js and the model together weigh far more than the rest of the deck, so
// nothing is fetched until the slide is actually reached.
type Props = { active: boolean };

// GLTFLoader renames every node as it loads: whitespace becomes underscores and
// a few characters are dropped. A name written the way Blender shows it matches
// nothing once loaded, so both sides go through the same transform.
const slug = (name: string) => name.replace(/\s/g, "_").replace(/[[\].:/]/g, "");
const CAP_NODE = slug("Capuchon amovible | gobelet vert transparent");

export function BottleViewer({ active }: Props) {
  const holder = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "failed">("idle");
  const [capOn, setCapOn] = useState(true);
  const capRef = useRef<((on: boolean) => void) | null>(null);
  // Latches on the first visit and never goes back. Setting status inside the
  // effect while listing it as a dependency would retrigger the effect and let
  // the cleanup tear the renderer down before the model finished loading.
  const [armed, setArmed] = useState(false);
  const started = useRef(false);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    if (active) setArmed(true);
  }, [active]);

  useEffect(() => {
    if (!armed || started.current || !holder.current) return;
    started.current = true;
    const mount = holder.current;
    setStatus("loading");
    let disposed = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const THREE = await import("three");
      const { GLTFLoader } = await import("three/examples/jsm/loaders/GLTFLoader.js");
      const { OrbitControls } = await import("three/examples/jsm/controls/OrbitControls.js");
      const { RoomEnvironment } =
        await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.background = new THREE.Color("#f5f1e8");
      // A room environment gives the aluminium and the transparent cap something
      // to reflect. Without it both read as flat grey.
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

      const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 100);
      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.enablePan = false;
      controls.zoomToCursor = true;
      controls.autoRotate = true;
      controls.autoRotateSpeed = 1.1;
      controls.addEventListener("start", () => {
        controls.autoRotate = false;
      });

      let frame = 0;
      new GLTFLoader().load(
        `${import.meta.env.BASE_URL}fomup-margarita-3d.glb`,
        (gltf) => {
          if (disposed) return;
          const model = gltf.scene;
          model.updateWorldMatrix(true, true);
          // Matched by prefix: the loader appends a counter to names that
          // sanitise to the same string. The marking is a child of the cap, so
          // hiding the one takes the other with it.
          let cap: InstanceType<typeof THREE.Object3D> | undefined;
          model.traverse((child) => {
            if (!cap && child.name.startsWith(CAP_NODE)) cap = child;
          });
          capRef.current = (on) => {
            if (cap) cap.visible = on;
          };
          const box = new THREE.Box3().setFromObject(model);
          const size = box.getSize(new THREE.Vector3());
          model.position.sub(box.getCenter(new THREE.Vector3()));
          scene.add(model);

          // Framed from the model's own bounds: the export is in Blender units,
          // so any hard coded camera distance would be a guess.
          const radius = Math.max(size.x, size.y, size.z) * 0.5;
          const distance = radius / Math.sin((camera.fov * Math.PI) / 360);
          camera.position.set(distance * 0.42, distance * 0.2, distance * 0.9);
          controls.minDistance = distance * 0.4;
          controls.maxDistance = distance * 2;
          controls.target.set(0, 0, 0);
          controls.update();
          setStatus("ready");
        },
        undefined,
        () => {
          if (!disposed) setStatus("failed");
        },
      );

      const resize = () => {
        const { clientWidth: w, clientHeight: h } = mount;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const observer = new ResizeObserver(resize);
      observer.observe(mount);

      const tick = () => {
        frame = requestAnimationFrame(tick);
        // No point burning a GPU frame on a slide nobody is looking at.
        if (!activeRef.current) return;
        controls.update();
        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(frame);
        observer.disconnect();
        controls.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [armed]);

  return (
    <div className="viewer">
      <div className="viewer-stage" ref={holder} data-status={status}>
        {status !== "ready" && (
          <p className="viewer-status">
            {status === "failed" ? "3D unavailable on this device" : "Loading the can"}
          </p>
        )}
      </div>
      <button
        type="button"
        className="viewer-button"
        disabled={status !== "ready"}
        onClick={() => {
          const next = !capOn;
          setCapOn(next);
          capRef.current?.(next);
        }}
      >
        {capOn ? "Remove the cap" : "Put the cap back"}
      </button>
    </div>
  );
}
