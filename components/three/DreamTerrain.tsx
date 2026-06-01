"use client";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export function DreamTerrain() {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometryRef = useRef<THREE.PlaneGeometry>(null);

  useFrame(({ clock }) => {
    if (!geometryRef.current) return;
    const time = clock.getElapsedTime() * 0.2;
    const position = geometryRef.current.attributes.position;
    
    for (let i = 0; i < position.count; i++) {
      const x = position.getX(i);
      const y = position.getY(i);
      
      const z = Math.sin(x * 0.5 + time) * 0.8 + 
                Math.cos(y * 0.3 + time * 0.8) * 0.5;
                
      position.setZ(i, z);
    }
    
    geometryRef.current.computeVertexNormals();
    position.needsUpdate = true;
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -3, -5]}>
      <planeGeometry ref={geometryRef} args={[30, 20, 64, 64]} />
      <meshStandardMaterial 
        color="#C36A4D" 
        wireframe={false}
        transparent
        opacity={0.15}
        roughness={0.8}
        metalness={0.2}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}
