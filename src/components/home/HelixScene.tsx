import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const STEPS = 54;
const RADIUS = 1.35;
const HEIGHT = 11;
const TURNS = 3.2;

const COBALT = new THREE.Color("#3a5cff");
const SKY = new THREE.Color("#7fb4ff");
const CREAM = new THREE.Color("#f2ead9");

function Helix({ reducedMotion }: { reducedMotion: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const beads = useRef<THREE.InstancedMesh>(null);
  const rungs = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    const up = new THREE.Vector3(0, 1, 0);
    const a = new THREE.Vector3();
    const b = new THREE.Vector3();
    const dir = new THREE.Vector3();
    for (let i = 0; i < STEPS; i += 1) {
      const t = i / (STEPS - 1);
      const angle = t * Math.PI * 2 * TURNS;
      const y = (t - 0.5) * HEIGHT;
      a.set(Math.cos(angle) * RADIUS, y, Math.sin(angle) * RADIUS);
      b.set(-a.x, y, -a.z);

      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(i % 6 === 0 ? 1.5 : 1);
      dummy.position.copy(a);
      dummy.updateMatrix();
      beads.current?.setMatrixAt(i * 2, dummy.matrix);
      beads.current?.setColorAt(i * 2, i % 6 === 0 ? SKY : COBALT);
      dummy.position.copy(b);
      dummy.updateMatrix();
      beads.current?.setMatrixAt(i * 2 + 1, dummy.matrix);
      beads.current?.setColorAt(i * 2 + 1, CREAM);

      dir.subVectors(b, a);
      dummy.position.copy(a).add(b).multiplyScalar(0.5);
      dummy.quaternion.setFromUnitVectors(up, dir.clone().normalize());
      dummy.scale.set(1, dir.length(), 1);
      dummy.updateMatrix();
      rungs.current?.setMatrixAt(i, dummy.matrix);
      rungs.current?.setColorAt(i, i % 3 === 0 ? SKY : COBALT);
    }
    for (const mesh of [beads.current, rungs.current]) {
      if (!mesh) continue;
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  }, []);

  useFrame((state, delta) => {
    const g = group.current;
    const s = spin.current;
    if (!g || !s) return;
    const viewport = window.innerHeight || 1;
    const scroll = window.scrollY / viewport;
    const wide = state.size.width > 900;
    if (!reducedMotion) s.rotation.y += delta * 0.28;
    // The helix drifts from the hero's free side to the centre and deeper into the scene as the page scrolls.
    const targetX = wide ? THREE.MathUtils.lerp(-3.1, 0, Math.min(scroll, 1)) : 0;
    const targetZ = -Math.min(scroll, 6) * 0.9;
    const k = Math.min(1, delta * 3);
    g.position.x = THREE.MathUtils.lerp(g.position.x, targetX, k);
    g.position.z = THREE.MathUtils.lerp(g.position.z, targetZ, k);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, 0.42 + scroll * 0.35 + state.pointer.x * 0.12, k);
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, 0.15 - state.pointer.y * 0.18, k);
    if (reducedMotion) s.rotation.y = scroll * 1.2;
    else s.rotation.y += (window.scrollY - (s.userData["lastScroll"] ?? window.scrollY)) * 0.0022;
    s.userData["lastScroll"] = window.scrollY;
  });

  return (
    <group ref={group} position={[-3.1, 0, 0]} rotation={[0.15, 0, 0.42]}>
      <group ref={spin}>
        <instancedMesh ref={beads} args={[undefined, undefined, STEPS * 2]}>
          <sphereGeometry args={[0.13, 20, 20]} />
          <meshStandardMaterial roughness={0.25} metalness={0.35} emissive="#1a2fb0" emissiveIntensity={0.55} />
        </instancedMesh>
        <instancedMesh ref={rungs} args={[undefined, undefined, STEPS]}>
          <cylinderGeometry args={[0.022, 0.022, 1, 8]} />
          <meshStandardMaterial roughness={0.4} metalness={0.2} emissive="#2847ff" emissiveIntensity={0.7} transparent opacity={0.75} />
        </instancedMesh>
      </group>
    </group>
  );
}

export function Dust({ reducedMotion }: { reducedMotion: boolean }) {
  const points = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 700;
    const arr = new Float32Array(count * 3);
    // Deterministic scatter so every render of the scene matches.
    let seed = 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (rnd() - 0.5) * 26;
      arr[i * 3 + 1] = (rnd() - 0.5) * 18;
      arr[i * 3 + 2] = (rnd() - 0.5) * 16 - 3;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    const p = points.current;
    if (!p) return;
    if (!reducedMotion) p.rotation.y += delta * 0.015;
    p.position.y = (window.scrollY / (window.innerHeight || 1)) * 0.6;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} color="#8fb6ff" transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function HelixScene() {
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
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 6]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-6, -2, 4]} intensity={40} color="#2847ff" />
      <pointLight position={[5, 3, -2]} intensity={18} color="#f2ead9" />
      <Helix reducedMotion={reducedMotion} />
      <Dust reducedMotion={reducedMotion} />
    </Canvas>
  );
}
