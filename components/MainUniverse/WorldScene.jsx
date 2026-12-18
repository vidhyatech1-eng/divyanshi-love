"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function Island({ position, color = "#e777aa", scale = 1 }) {
  const mesh = useRef();
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.08 + position[0];
    }
  });
  return (
    <Float speed={1.2} floatIntensity={0.35}>
      <group position={position} scale={scale}>
        <mesh ref={mesh} position={[0, 0.15, 0]}>
          <cylinderGeometry args={[1.15, 0.52, 0.42, 48]} />
          <meshPhysicalMaterial color={color} roughness={0.32} metalness={0.14} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <torusGeometry args={[0.52, 0.08, 12, 48]} />
          <meshStandardMaterial color="#ffd3e7" emissive="#b82d71" emissiveIntensity={0.45} />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingHeart({ position }) {
  const shape = useMemo(() => {
    const heart = new THREE.Shape();
    heart.moveTo(0, 0.28);
    heart.bezierCurveTo(0, 0.28, -0.32, 0.64, -0.72, 0.28);
    heart.bezierCurveTo(-1.3, -0.22, -0.65, -1, 0, -1.45);
    heart.bezierCurveTo(0.65, -1, 1.3, -0.22, 0.72, 0.28);
    heart.bezierCurveTo(0.32, 0.64, 0, 0.28, 0, 0.28);
    return new THREE.ExtrudeGeometry(heart, { depth: 0.18, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08 });
  }, []);
  return (
    <Float speed={1.7} rotationIntensity={0.6}>
      <mesh geometry={shape} position={position} scale={0.38}>
        <meshPhysicalMaterial color="#ff9dc9" emissive="#cf397f" emissiveIntensity={0.8} transmission={0.28} />
      </mesh>
    </Float>
  );
}

export default function WorldScene() {
  return (
    <Canvas
      dpr={[1, 1.35]}
      camera={{ position: [0, 2.2, 7], fov: 44 }}
      gl={{ alpha: true, antialias: true }}
    >
      <ambientLight intensity={0.8} color="#f6d5ff" />
      <directionalLight position={[4, 6, 5]} intensity={2.2} color="#fff1f7" />
      <pointLight position={[-5, 2, 2]} intensity={5} color="#a470ff" />
      <Island position={[-3.2, -0.3, -1]} color="#c75f95" scale={0.92} />
      <Island position={[3.1, 0.3, -2]} color="#b674c5" scale={0.78} />
      <Island position={[0.2, -1.3, -3]} color="#9e5bad" scale={1.15} />
      <FloatingHeart position={[-1.8, 1.35, -1]} />
      <FloatingHeart position={[2.2, 1.7, -2]} />
      <Sparkles count={180} scale={[10, 6, 8]} size={2.1} speed={0.25} color="#ffd1e6" />
    </Canvas>
  );
}
