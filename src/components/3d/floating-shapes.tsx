"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, Sphere, Torus, Octahedron } from "@react-three/drei";
import * as THREE from "three";

export function FloatingShapes() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.5} rotationIntensity={1.5} floatIntensity={2}>
        <Sphere args={[1, 32, 32]} position={[-4, 2, -5]}>
          <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.8} wireframe />
        </Sphere>
      </Float>
      
      <Float speed={2} rotationIntensity={2} floatIntensity={1.5}>
        <Torus args={[0.8, 0.2, 16, 32]} position={[3, 1, -2]} rotation={[Math.PI / 4, 0, 0]}>
          <meshStandardMaterial color="#888888" roughness={0.2} metalness={0.9} />
        </Torus>
      </Float>

      <Float speed={1} rotationIntensity={1} floatIntensity={3}>
        <Octahedron args={[1.2]} position={[-2, -3, -4]}>
          <meshStandardMaterial color="#444444" roughness={0.1} metalness={1} wireframe />
        </Octahedron>
      </Float>
    </group>
  );
}
