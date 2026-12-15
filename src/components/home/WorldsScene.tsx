import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

import { Dust } from "./HelixScene";

const ORBIT = 2.7;
const WORLDS = [
  { color: "#3a5cff", angle: Math.PI / 2, y: 0.5 },
  { color: "#f2ead9", angle: Math.PI / 2 + (Math.PI * 2) / 3, y: -0.45 },
  { color: "#35c6c0", angle: Math.PI / 2 + (Math.PI * 4) / 3, y: 0.1 },
].map((w) => ({ ...w, position: [Math.cos(w.angle) * ORBIT, w.y, Math.sin(w.angle) * ORBIT] as const }));

/** One independent customer environment: its own planet, ring and moons. */
function World({ color, position, reducedMotion }: { color: string; position: readonly [number, number, number]; reducedMotion: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current && !reducedMotion) ref.current.rotation.y -= delta * 0.9;
  });
  return (
    <group position={[position[0], position[1], position[2]]}>
      <mesh>
        <sphereGeometry args={[0.52, 40, 40]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.3} emissive={color} emissiveIntensity={0.18} />
      </mesh>
      <group ref={ref} rotation={[0.5, 0, 0.25]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.86, 0.012, 8, 80]} />
          <meshBasicMaterial color={color} transparent opacity={0.8} />
        </mesh>
        <mesh position={[0.86, 0, 0]}>
          <sphereGeometry args={[0.075, 16, 16]} />
          <meshStandardMaterial color="#ffffff" emissive={color} emissiveIntensity={0.8} />
        </mesh>
        <mesh position={[-0.6, 0, 0.62]}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
        </mesh>
      </group>
    </group>
  );
}

function System({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);

  // Dashed links stand for the shared technology and licence, not for shared data.
  const links = useMemo(
    () =>
      WORLDS.map((w) => {
        const geometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(...w.position)]);
        const line = new THREE.Line(
          geometry,
          new THREE.LineDashedMaterial({ color: "#8fb6ff", dashSize: 0.09, gapSize: 0.11, transparent: true, opacity: 0.75 }),
        );
        line.computeLineDistances();
        return line;
      }),
    [],
  );

  useFrame((state, delta) => {
    const g = group.current;
    const s = spin.current;
    if (!g || !s) return;
    const scroll = window.scrollY / (window.innerHeight || 1);
    const wide = state.size.width > 900;
    if (reducedMotion) s.rotation.y = scroll * 0.8;
    else {
      s.rotation.y += delta * 0.22;
      if (core.current) {
        core.current.rotation.x += delta * 0.35;
        core.current.rotation.y -= delta * 0.25;
      }
    }
    const k = Math.min(1, delta * 3);
    g.position.x = THREE.MathUtils.lerp(g.position.x, wide ? THREE.MathUtils.lerp(-3.3, 0, Math.min(scroll, 1)) : 0, k);
    g.position.y = THREE.MathUtils.lerp(g.position.y, wide ? 0 : 1.6, k);
    g.position.z = THREE.MathUtils.lerp(g.position.z, -Math.min(scroll, 6) * 1.1 - (wide ? 0 : 2.5), k);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.42 - state.pointer.y * 0.15 + scroll * 0.12, k);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -0.12 + state.pointer.x * 0.1, k);
  });

  return (
    <group ref={group} position={[-3.3, 0, 0]} rotation={[0.42, 0, -0.12]}>
      <group ref={spin}>
        <group ref={core}>
          <mesh>
            <icosahedronGeometry args={[0.72, 0]} />
            <meshStandardMaterial color="#2847ff" flatShading roughness={0.2} metalness={0.5} emissive="#1a2fb0" emissiveIntensity={0.9} />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[1.08, 1]} />
            <meshBasicMaterial color="#7fb4ff" wireframe transparent opacity={0.35} />
          </mesh>
        </group>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[ORBIT, 0.006, 6, 160]} />
          <meshBasicMaterial color="#f2ead9" transparent opacity={0.22} />
        </mesh>
        {links.map((line, i) => (
          <primitive key={i} object={line} />
        ))}
        {WORLDS.map((w) => (
          <World key={w.color} color={w.color} position={w.position} reducedMotion={reducedMotion} />
        ))}
      </group>
    </group>
  );
}

export default function WorldsScene() {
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
