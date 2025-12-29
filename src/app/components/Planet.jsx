"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

export default function Planet({ texture, size, position, speed }) {
  const mesh = useRef();
  const map = useTexture(texture);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += speed;
    mesh.current.rotation.x = Math.sin(clock.elapsedTime * 0.3) * 0.03;
  });

  return (
    <mesh ref={mesh} position={position}>
      <sphereGeometry args={[size, 64, 64]} />
      <meshStandardMaterial map={map} />
    </mesh>
  );
}
