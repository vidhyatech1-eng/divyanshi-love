"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function CrystalHeart({ success = false }) {
  const group = useRef();
  const heart = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.35);
    shape.bezierCurveTo(0, 0.35, -0.45, 0.95, -1.15, 0.45);
    shape.bezierCurveTo(-2.1, -0.25, -1.15, -1.45, 0, -2.25);
    shape.bezierCurveTo(1.15, -1.45, 2.1, -0.25, 1.15, 0.45);
    shape.bezierCurveTo(0.45, 0.95, 0, 0.35, 0, 0.35);
    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.55,
      bevelEnabled: true,
      bevelSegments: 12,
      steps: 2,
      bevelSize: 0.18,
      bevelThickness: 0.18,
      curveSegments: 32,
    });
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    const targetX = state.pointer.y * 0.18;
    const targetY = state.pointer.x * 0.26;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      targetX,
      4,
      delta,
    );
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      targetY + state.clock.elapsedTime * 0.12,
      4,
      delta,
    );
    const pulse = success ? 1.35 + Math.sin(state.clock.elapsedTime * 8) * 0.08 : 1;
    group.current.scale.lerp(
      new THREE.Vector3(pulse, pulse, pulse),
      0.08,
    );
  });

  return (
    <group ref={group} rotation={[0.1, 0, 0]}>
      <mesh geometry={heart} scale={0.78}>
        <meshPhysicalMaterial
          color="#ff82bd"
          emissive="#c31465"
          emissiveIntensity={success ? 1.8 : 0.55}
          roughness={0.08}
          metalness={0.08}
          transmission={0.72}
          thickness={1.8}
          transparent
          opacity={0.86}
          clearcoat={1}
          clearcoatRoughness={0.08}
          ior={1.46}
        />
      </mesh>
      <pointLight color="#ff68ae" intensity={success ? 24 : 9} distance={9} />
    </group>
  );
}
