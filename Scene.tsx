import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, ContactShadows } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Sculpture({ compact = false, wireframe = false, roughness = 0.24, speed = 1 }: {
  compact?: boolean; wireframe?: boolean; roughness?: number; speed?: number;
}) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!group.current || !mesh.current) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.22 + Math.sin(t * 0.18) * 0.12, 4, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -state.pointer.y * 0.16 + Math.cos(t * 0.15) * 0.08, 4, delta);
    mesh.current.rotation.z += delta * 0.11 * speed;
  });
  return (
    <group ref={group} scale={compact ? 0.58 : 1}>
      <Float speed={1.15} rotationIntensity={0.12} floatIntensity={0.18}>
        <mesh ref={mesh}>
          <torusKnotGeometry args={[1.02, 0.32, 220, 24, 2, 3]} />
          <meshPhysicalMaterial color="#B9B7B0" metalness={0.82} roughness={roughness}
            clearcoat={0.72} clearcoatRoughness={0.2} wireframe={wireframe} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0.2, 0]} scale={1.48}>
          <torusGeometry args={[1, 0.008, 8, 120]} />
          <meshStandardMaterial color="#D94E1F" metalness={0.55} roughness={0.4} />
        </mesh>
      </Float>
    </group>
  );
}

export function HeroScene() {
  return <Canvas camera={{ position: [0, 0, 5.1], fov: 36 }} dpr={[1, 1.6]} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={0.65} />
    <spotLight position={[4, 5, 5]} intensity={85} angle={0.42} penumbra={0.8} />
    <pointLight position={[-4, -2, 2]} intensity={18} color="#D7D0C5" />
    <Sculpture />
    <Environment preset="studio" />
    <ContactShadows position={[0, -1.8, 0]} opacity={0.25} scale={5} blur={2.5} far={4} />
  </Canvas>;
}

export function MiniScene({ wireframe, roughness, speed }: { wireframe: boolean; roughness: number; speed: number }) {
  return <Canvas camera={{ position: [0, 0, 4.5], fov: 42 }} dpr={[1, 1.5]}>
    <ambientLight intensity={0.8} />
    <spotLight position={[3, 4, 4]} intensity={65} />
    <Sculpture compact wireframe={wireframe} roughness={roughness} speed={speed} />
    <Environment preset="studio" />
  </Canvas>;
}
