import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { ORG_COUNT, orgFocus } from "@/data/organizations";

import { Dust } from "./HelixScene";

const RING = 2.35;
const HEIGHTS = [2.1, 1.75, 1.15, 1.35, 0.95, 1.25];
// One tower per organization, standing on a shared platform around the DNAcomm core.
const TOWERS = Array.from({ length: ORG_COUNT }, (_, i) => {
  const angle = Math.PI / 2 + (i / ORG_COUNT) * Math.PI * 2;
  return {
    x: Math.cos(angle) * RING,
    z: Math.sin(angle) * RING,
    height: HEIGHTS[i % HEIGHTS.length] ?? 1,
    color: i < 2 ? "#f2ead9" : i % 2 ? "#7fb4ff" : "#3a5cff",
  };
});

function City({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const towers = useRef<(THREE.Group | null)[]>([]);
  const bodies = useRef<(THREE.Mesh | null)[]>([]);
  const caps = useRef<(THREE.Mesh | null)[]>([]);

  const roads = useMemo(
    () =>
      new THREE.BufferGeometry().setFromPoints(
        TOWERS.flatMap((t) => [new THREE.Vector3(0, 0.04, 0), new THREE.Vector3(t.x, 0.04, t.z)]),
      ),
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
      s.rotation.y += delta * 0.18;
      if (core.current) {
        core.current.rotation.y -= delta * 0.6;
        core.current.position.y = 1.55 + Math.sin(t * 1.1) * 0.12;
      }
      caps.current.forEach((cap, i) => {
        if (!cap) return;
        cap.rotation.y += delta * 1.2;
        cap.position.y = (TOWERS[i]?.height ?? 1) + 0.38 + Math.sin(t * 1.4 + i) * 0.07;
      });
    }
    const k = Math.min(1, delta * 3);
    towers.current.forEach((tower, i) => {
      const body = bodies.current[i];
      if (!tower || !body) return;
      const on = orgFocus.index === i;
      tower.scale.y = THREE.MathUtils.lerp(tower.scale.y, on ? 1.35 : 1, k * 1.5);
      const material = body.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = THREE.MathUtils.lerp(material.emissiveIntensity, on ? 1.6 : 0.3, k * 1.5);
    });
    g.position.x = THREE.MathUtils.lerp(g.position.x, wide ? THREE.MathUtils.lerp(-3.3, 0, Math.min(scroll, 1)) : 0, k);
    g.position.y = THREE.MathUtils.lerp(g.position.y, wide ? -0.9 : 0.9, k);
    g.position.z = THREE.MathUtils.lerp(g.position.z, -Math.min(scroll, 6) * 1.1 - (wide ? 0 : 2.5), k);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.48 - state.pointer.y * 0.12 + scroll * 0.1, k);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -0.06 + state.pointer.x * 0.08, k);
  });

  return (
    <group ref={group} position={[-3.3, -0.9, 0]} rotation={[0.48, 0, -0.06]}>
      <group ref={spin}>
        <mesh position={[0, -0.03, 0]}>
          <cylinderGeometry args={[3.2, 3.2, 0.06, 72]} />
          <meshStandardMaterial color="#16234f" roughness={0.4} metalness={0.6} transparent opacity={0.55} />
        </mesh>
        {[3.2, RING, 1.1].map((r) => (
          <mesh key={r} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
            <torusGeometry args={[r, 0.012, 6, 160]} />
            <meshBasicMaterial color={r === RING ? "#f2ead9" : "#7fb4ff"} transparent opacity={r === RING ? 0.35 : 0.7} />
          </mesh>
        ))}
        <lineSegments geometry={roads}>
          <lineBasicMaterial color="#8fb6ff" transparent opacity={0.6} />
        </lineSegments>

        <mesh position={[0, 0.6, 0]}>
          <cylinderGeometry args={[0.03, 0.2, 1.2, 12]} />
          <meshStandardMaterial color="#2847ff" emissive="#2847ff" emissiveIntensity={1.2} transparent opacity={0.7} />
        </mesh>
        <mesh ref={core} position={[0, 1.55, 0]}>
          <icosahedronGeometry args={[0.48, 0]} />
          <meshStandardMaterial color="#2847ff" flatShading roughness={0.2} metalness={0.5} emissive="#1a2fb0" emissiveIntensity={1} />
        </mesh>

        {TOWERS.map((tower, i) => (
          <group
            key={i}
            ref={(node) => {
              towers.current[i] = node;
            }}
            position={[tower.x, 0, tower.z]}
          >
            <mesh
              ref={(mesh) => {
                bodies.current[i] = mesh;
              }}
              position={[0, tower.height / 2, 0]}
            >
              <cylinderGeometry args={[0.36, 0.42, tower.height, 6]} />
              <meshStandardMaterial
                color={tower.color}
                flatShading
                roughness={0.3}
                metalness={0.45}
                emissive={tower.color}
                emissiveIntensity={0.3}
                transparent
                opacity={0.92}
              />
            </mesh>
            <mesh position={[0, tower.height / 2, 0]}>
              <cylinderGeometry args={[0.44, 0.5, tower.height, 6, 4]} />
              <meshBasicMaterial color="#8fb6ff" wireframe transparent opacity={0.28} />
            </mesh>
            <mesh
              ref={(mesh) => {
                caps.current[i] = mesh;
              }}
              position={[0, tower.height + 0.38, 0]}
            >
              <octahedronGeometry args={[0.15, 0]} />
              <meshStandardMaterial color="#ffffff" emissive={tower.color} emissiveIntensity={1.1} flatShading />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function OrgScene() {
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
      <City reducedMotion={reducedMotion} />
      <Dust reducedMotion={reducedMotion} />
    </Canvas>
  );
}
