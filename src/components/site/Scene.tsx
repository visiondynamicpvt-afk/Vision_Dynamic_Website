import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { Group, Mesh, Vector3, CanvasTexture, RepeatWrapping } from "three";
import { ParametricGeometry } from "three/addons/geometries/ParametricGeometry.js";

type StudioPalette = { glass: string; metal: string; light: string; graphite: string };
const fallbackPalette: StudioPalette = { glass: "", metal: "", light: "", graphite: "" };

function Sculpture({
  globe,
  palette,
  reduced,
}: {
  globe: boolean;
  palette: StudioPalette;
  reduced: boolean;
}) {
  const group = useRef<Group>(null);
  const globeRef = useRef<Mesh>(null);
  const geometry = useMemo(
    () =>
      new ParametricGeometry(
        (u: number, v: number, target: Vector3) => {
          const a = u * Math.PI * 2;
          const b = v * Math.PI * 2;
          const width = Math.cos(b) * 0.36;
          const thickness = Math.sin(b) * 0.065;
          const radial = width * Math.cos(a) - thickness * Math.sin(a);
          const vertical = width * Math.sin(a) + thickness * Math.cos(a);
          target.set((1.32 + radial) * Math.cos(a), (1.32 + radial) * Math.sin(a) * 1.08, vertical);
        },
        144,
        20,
      ),
    [],
  );
  const brushed = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      for (let y = 0; y < 128; y++) {
        const shade = 110 + Math.round(Math.sin(y * 17.3) * 20);
        ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
        ctx.fillRect(0, y, 128, 1);
      }
    }
    const texture = new CanvasTexture(canvas);
    texture.wrapS = texture.wrapT = RepeatWrapping;
    texture.repeat.set(2, 4);
    return texture;
  }, []);
  useEffect(
    () => () => {
      geometry.dispose();
      brushed.dispose();
    },
    [geometry, brushed],
  );
  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (group.current && !reduced) {
      const ease = 1 - Math.exp(-3 * dt);
      group.current.rotation.y += (state.pointer.x * 0.28 - group.current.rotation.y) * ease;
      group.current.rotation.x += (-state.pointer.y * 0.16 - group.current.rotation.x) * ease;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.07;
    }
    if (globeRef.current && !reduced) globeRef.current.rotation.y += dt * 0.12;
    const wrapper = state.gl.domElement.parentElement;
    if (wrapper && !wrapper.hasAttribute("data-scene-ready"))
      wrapper.setAttribute("data-scene-ready", "true");
  });
  if (globe)
    return (
      <group>
        <mesh ref={globeRef}>
          <icosahedronGeometry args={[1.8, 3]} />
          <meshBasicMaterial color={palette.metal} wireframe transparent opacity={0.5} />
        </mesh>
        <mesh rotation={[0.8, 0.1, 0.3]}>
          <torusGeometry args={[1.92, 0.008, 6, 100]} />
          <meshBasicMaterial color={palette.graphite} />
        </mesh>
      </group>
    );
  return (
    <group ref={group} scale={1.12}>
      <group rotation={[0.35, -0.48, -0.35]}>
        <mesh geometry={geometry} position={[-0.25, 0.12, 0]} rotation={[0.1, 0.25, 0]}>
          <meshPhysicalMaterial
            color={palette.metal}
            metalness={0.92}
            roughness={0.24}
            roughnessMap={brushed}
            clearcoat={0.5}
          />
        </mesh>
        <mesh geometry={geometry} position={[0.38, -0.1, 0.48]} rotation={[1.2, 0.5, -0.3]}>
          <meshPhysicalMaterial
            color={palette.glass}
            metalness={0.02}
            roughness={0.14}
            transmission={0.8}
            thickness={0.75}
            ior={1.48}
            clearcoat={1}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function Scene({ globe = false }: { globe?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const [palette, setPalette] = useState<StudioPalette>(fallbackPalette);
  useEffect(() => {
    const styles = getComputedStyle(ref.current ?? document.documentElement);
    setPalette({
      glass: styles.getPropertyValue("--studio-glass").trim(),
      metal: styles.getPropertyValue("--studio-metal").trim(),
      light: styles.getPropertyValue("--studio-light").trim(),
      graphite: styles.getPropertyValue("--studio-graphite").trim(),
    });
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(media.matches);
    const update = () => setReduced(media.matches);
    media.addEventListener("change", update);
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry?.isIntersecting ?? false),
      { rootMargin: "100px" },
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      media.removeEventListener("change", update);
    };
  }, []);
  return (
    <div
      className="scene-wrapper"
      ref={ref}
      aria-label={
        globe
          ? "Rotating globe connecting Kathmandu to the world"
          : "Interactive interlocking frosted glass and brushed champagne ribbon sculpture"
      }
    >
      {palette.metal && (
        <Canvas
          dpr={[1, 1.5]}
          frameloop={visible && !reduced ? "always" : "demand"}
          camera={{ position: [0, 0, 7.5], fov: 38 }}
          gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
          fallback={
            <div className="scene-fallback">
              <div className="static-lens" />
            </div>
          }
        >
          <ambientLight intensity={0.65} />
          <directionalLight position={[3, 5, 5]} intensity={2} color={palette.light} />
          <Sculpture globe={globe} palette={palette} reduced={reduced} />
          <Environment resolution={128}>
            <Lightformer
              intensity={3}
              color={palette.light}
              position={[0, 5, 0]}
              scale={[10, 4, 1]}
            />
            <Lightformer
              intensity={2}
              color={palette.light}
              position={[-5, 1, 2]}
              rotation-y={Math.PI / 2}
              scale={[10, 3, 1]}
            />
            <Lightformer
              intensity={2}
              color={palette.metal}
              position={[4, 0, 3]}
              scale={[3, 6, 1]}
            />
            <Lightformer
              intensity={1}
              color={palette.light}
              position={[0, -4, 2]}
              scale={[10, 1, 1]}
            />
          </Environment>
        </Canvas>
      )}
    </div>
  );
}
