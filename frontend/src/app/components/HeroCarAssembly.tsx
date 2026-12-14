import { Component, Suspense, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Center,
  Environment,
  OrbitControls,
  useGLTF,
} from "@react-three/drei";
import { Group, MathUtils, Mesh, Vector3 } from "three";
import { assetUrl } from "../lib/asset";

/**
 * Monoplaza F1 profesional (SF-25 base, CC BY 4.0 — Abu Saif / Sketchfab),
 * retinteado a paleta STEM Racing Spain.
 */
const MODEL_URL = assetUrl("/models/stem-racing-f1.glb?v=6");

// Cada recorrido se expresa en los ejes del modelo: X lateral, Y altura, Z morro.
function slide(start: number, duration: number, x: number, y: number, z: number) {
  return { start, end: start + duration, offset: new Vector3(x, y, z) };
}

const rearWing = slide(2.42, 0.72, 0, 0.74, -0.78);
const frontWing = slide(3.16, 0.68, 0, 0, 1.02);
const finish = frontWing.end;

function assemblyMotion(name: string) {
  const part = name.toLowerCase();
  const side = /_(l|lf|lr|fl|rl)_/.test(part) ? 1 : -1;
  if (/floor_damage/.test(part)) return [slide(0.18, 0.65, side * 0.42, -0.32, 0)];
  if (/cockpit|driver|hal_/.test(part)) return [slide(0.34, 0.7, 0, 1, 0)];
  if (/sidepod/.test(part)) return [slide(0.58, 0.72, side * 0.96, 0.2, 0)];
  if (/^sus_|^suspension_/.test(part)) return [slide(0.84, 0.59, side * 0.56, 0, 0)];
  if (/canopy|camera_wing/.test(part)) return [slide(1, 0.8, 0, 1.15, -0.18)];
  if (/wing_mirror/.test(part)) return [slide(1.25, 0.48, side * 0.5, 0.48, 0)];
  if (/^susp_|^hub_/.test(part)) {
    const start = part.startsWith("hub_") ? 1.74 : 1.38;
    // Aproximación, alineación y último desplazamiento axial sobre el buje.
    return [slide(start, 0.58, side * 0.92, 0, 0), slide(start + 0.59, 0.2, side * 0.14, 0, 0)];
  }
  if (/diffuser|rain_lights/.test(part)) return [slide(1.92, 0.68, 0, -0.21, -0.76)];
  if (/drs/.test(part)) return [slide(2.02, 0.48, 0, 0.38, 0), rearWing];
  if (/rearwing/.test(part)) return [rearWing];
  if (/nosecone/.test(part)) return [slide(2.48, 0.62, 0, 0.58, 0), frontWing];
  if (/frontwing/.test(part)) return [slide(2.58, 0.5, side * 0.38, 0, 0), frontWing];
  if (/frontflap/.test(part)) return [slide(2.68, 0.46, 0, 0.28, 0), frontWing];
  if (/frontspoiler/.test(part)) return [frontWing];
  return [];
}

function AssemblingCar({ reducedMotion }: { reducedMotion: boolean }) {
  const { scene } = useGLTF(MODEL_URL);
  const root = useRef<Group>(null);
  const elapsed = useRef(0);
  const viewport = useThree((state) => state.viewport);
  // Reservar espacio para los alerones separados y la vista elevada inicial.
  const fit = (width: number) => Math.min(viewport.width / width, viewport.height / (width * 0.78));

  const clone = useMemo(() => scene.clone(true), [scene]);

  const parts = useMemo(() => {
    const chassis =
      clone.getObjectByName("GLTF_SceneRootNode_2") ??
      clone.getObjectByName("GLTF_SceneRootNode");
    return (chassis?.children ?? []).flatMap((object) => {
      const steps = assemblyMotion(object.name);
      if (!steps.length) return [];
      const tires: { mesh: Mesh; angle: number }[] = [];
      if (/^(HUB|SUSP)_/.test(object.name)) {
        object.traverse((mesh) => {
          if (mesh instanceof Mesh && /^TIRE_/.test(mesh.material.name)) {
            tires.push({ mesh, angle: mesh.rotation.x });
          }
        });
      }
      return [{ object, rest: object.position.clone(), steps, tires }];
    });
  }, [clone]);

  useEffect(() => {
    elapsed.current = 0;
    return () => {
      for (const part of parts) {
        part.object.position.copy(part.rest);
        for (const { mesh, angle } of part.tires) mesh.rotation.x = angle;
      }
    };
  }, [parts, reducedMotion]);

  useFrame(({ gl }, delta) => {
    if (!root.current) return;
    const t = reducedMotion ? finish + 0.6 : elapsed.current;
    elapsed.current += Math.min(delta, 0.05);
    const ease = (start: number, end: number) => MathUtils.smootherstep(t, start, end);

    if (elapsed.current <= 0.5 || reducedMotion) {
      gl.domElement.style.opacity = String(ease(0, 0.4));
    }
    if (!reducedMotion && t <= finish + 0.05) {
      for (const { object, rest, steps, tires } of parts) {
        object.position.copy(rest);
        for (const { start, end, offset } of steps) {
          object.position.addScaledVector(offset, 1 - ease(start, end));
        }
        // El neumático gira alrededor de su propio eje, sin arrastrar los frenos.
        for (const { mesh, angle } of tires) {
          mesh.rotation.x = angle - 2.8 * (1 - ease(steps[0].start - 0.24, steps[0].end));
        }
      }
    }

    // Mantener ambos ejes visibles hasta que se asienten las ruedas.
    const sweep = ease(0.35, 3.4);
    const close = ease(frontWing.start, finish + 0.32);
    const orbit = Math.max(0, t - finish - 0.6);
    root.current.scale.setScalar(fit(MathUtils.lerp(8.15, 6.15, close)));
    root.current.rotation.set(
      0,
      0.42 - 0.68 * sweep + 0.26 * ease(3.4, finish + 0.6)
        - 0.12 * (orbit + Math.expm1(-orbit)),
      -0.84 * (1 - ease(0.35, finish + 0.25)),
      "YXZ",
    );
  });

  return (
    <group ref={root} scale={fit(reducedMotion ? 6.15 : 8.15)}>
      <Center>
        <primitive object={clone} />
      </Center>
    </group>
  );
}

useGLTF.preload(MODEL_URL);

class CanvasErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

type HeroCarAssemblyProps = {
  reducedMotion?: boolean | null;
};

export function HeroCarAssembly({ reducedMotion = false }: HeroCarAssemblyProps) {
  const reduce = Boolean(reducedMotion);
  const [failed, setFailed] = useState(false);


  if (failed) {
    return (
      <div className="relative flex min-h-[26rem] w-full items-center justify-center lg:min-h-[34rem]">
        <p className="font-display text-xs tracking-[0.22em] text-white/55">
          No se pudo cargar el monoplaza 3D
        </p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[5/4] w-full min-h-[26rem] lg:absolute lg:inset-y-0 lg:left-[-42%] lg:right-[-18%] lg:aspect-auto lg:h-full lg:min-h-0 lg:w-auto">
      <CanvasErrorBoundary onError={() => setFailed(true)}>
        <Canvas
          orthographic
          camera={{ position: [8, 3, 3.6], zoom: 88, near: 0.1, far: 100 }}
          dpr={[1, 1.75]}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: "high-performance",
          }}
          className="absolute inset-0 h-full w-full touch-none"
          style={{ overflow: "visible" }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.4} />
            <directionalLight position={[4, 6, 5]} intensity={1.4} />
            <directionalLight position={[-3, 4, -4]} intensity={2.1} />
            <AssemblingCar reducedMotion={reduce} />
            <Environment preset="city" environmentIntensity={0.65} />
          </Suspense>
          <OrbitControls
            makeDefault
            enablePan={false}
            enableZoom={false}
            minPolarAngle={Math.PI / 3.4}
            maxPolarAngle={Math.PI / 2.05}
          />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
