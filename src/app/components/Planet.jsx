"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

export default function Planet({ texture, size, position }) {
  const mesh = useRef();
  const map = useTexture(texture);

  useFrame(() => {
    mesh.current.rotation.y += 0.002;
  });

  return (
    <mesh ref={mesh} position={position}>
      <sphereGeometry args={[size, 64, 64]} />
      <meshStandardMaterial map={map} />
    </mesh>
  );
}
