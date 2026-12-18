import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { capabilityFocus } from "@/data/technology";

import { Dust } from "./HelixScene";

const RADIUS = 2.5;
const PHI = (1 + Math.sqrt(5)) / 2;
// The twelve corners of an icosahedron: one node per AppOn capability group.
const RAW: [number, number, number][] = [
  [0, 1, PHI], [1, PHI, 0], [PHI, 0, 1], [0, -1, PHI], [-1, PHI, 0], [PHI, 0, -1],
  [1, -PHI, 0], [-PHI, 0, 1], [0, 1, -PHI], [-1, -PHI, 0], [-PHI, 0, -1], [0, -1, -PHI],
];
const NODES = RAW.map(([x, y, z]) => {
  const k = RADIUS / Math.hypot(x, y, z);
  return new THREE.Vector3(x * k, y * k, z * k);
});
const SLABS = [0, 1, 2, 3];

function System({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);
  const nodes = useRef<(THREE.Mesh | null)[]>([]);
  const slabs = useRef<(THREE.Mesh | null)[]>([]);

  // Every capability can combine with its neighbours: the edges of the solid.
  const edges = useMemo(() => {
    const points: THREE.Vector3[] = [];
    const edge = NODES[0]!.distanceTo(NODES[1]!) * 1.01;
    NODES.forEach((a, i) => {
      NODES.forEach((b, j) => {
        if (j > i && a.distanceTo(b) < edge) points.push(a, b);
      });
    });
    return new THREE.BufferGeometry().setFromPoints(points);
  }, []);
  const spokes = useMemo(
    () => new THREE.BufferGeometry().setFromPoints(NODES.flatMap((n) => [new THREE.Vector3(0, 0, 0), n])),
    [],
  );

  useFrame((state, delta) => {
    const g = group.current;
    const s = spin.current;
    if (!g || !s) return;
    const scroll = window.scrollY / (window.innerHeight || 1);
    const wide = state.size.width > 900;
    const t = state.clock.elapsedTime;
    if (reducedMotion) s.rotation.y = scroll * 0.8;
    else {
      s.rotation.y += delta * 0.16;
      s.rotation.x += delta * 0.05;
      if (core.current) core.current.rotation.y -= delta * 0.5;
      slabs.current.forEach((slab, n) => {
        if (slab) slab.position.y = (n - 1.5) * (0.3 + Math.sin(t * 0.9) * 0.07);
      });
    }
    const k = Math.min(1, delta * 3);
    nodes.current.forEach((node, i) => {
      if (!node) return;
      const on = capabilityFocus.index === i;
      const target = on ? 2.3 : 1;
      node.scale.setScalar(THREE.MathUtils.lerp(node.scale.x, target, k * 1.5));
      const material = node.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = THREE.MathUtils.lerp(material.emissiveIntensity, on ? 2.6 : 0.5, k * 1.5);
    });
    g.position.x = THREE.MathUtils.lerp(g.position.x, wide ? THREE.MathUtils.lerp(-3.3, 0, Math.min(scroll, 1)) : 0, k);
    g.position.y = THREE.MathUtils.lerp(g.position.y, wide ? 0 : 1.6, k);
    g.position.z = THREE.MathUtils.lerp(g.position.z, -Math.min(scroll, 6) * 1.1 - (wide ? 0 : 2.5), k);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.3 - state.pointer.y * 0.18 + scroll * 0.1, k);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -0.1 + state.pointer.x * 0.12, k);
  });

  return (
    <group ref={group} position={[-3.3, 0, 0]} rotation={[0.3, 0, -0.1]}>
      <group ref={spin}>
        <group ref={core} rotation={[0.35, 0, 0.2]}>
          {SLABS.map((n) => (
            <mesh
              key={n}
              ref={(mesh) => {
                slabs.current[n] = mesh;
              }}
              position={[0, (n - 1.5) * 0.3, 0]}
            >
              <boxGeometry args={[1.35, 0.1, 1.35]} />
              <meshStandardMaterial
                color={n % 2 ? "#f2ead9" : "#2847ff"}
                roughness={0.25}
                metalness={0.45}
                emissive={n % 2 ? "#6b6350" : "#1a2fb0"}
                emissiveIntensity={0.7}
                transparent
                opacity={0.92}
              />
            </mesh>
          ))}
        </group>
        <lineSegments geometry={edges}>
          <lineBasicMaterial color="#8fb6ff" transparent opacity={0.55} />
        </lineSegments>
        <lineSegments geometry={spokes}>
          <lineBasicMaterial color="#f2ead9" transparent opacity={0.12} />
        </lineSegments>
        {NODES.map((p, i) => (
          <mesh
            key={i}
            ref={(mesh) => {
              nodes.current[i] = mesh;
            }}
            position={p}
          >
            <sphereGeometry args={[0.13, 24, 24]} />
            <meshStandardMaterial color={i % 3 === 0 ? "#f2ead9" : "#7fb4ff"} emissive="#3a5cff" emissiveIntensity={0.5} roughness={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function CapabilityScene() {
  const reducedMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  );
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 10], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 6]} intensity={2.4} color="#ffffff" />
      <pointLight position={[-6, -2, 4]} intensity={40} color="#2847ff" />
      <pointLight position={[5, 3, -2]} intensity={16} color="#f2ead9" />
      <System reducedMotion={reducedMotion} />
      <Dust reducedMotion={reducedMotion} />
    </Canvas>
  );
}
