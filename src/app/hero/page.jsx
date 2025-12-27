"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Planet from "../components/Planets";
import * as THREE from "three";

export default function Home() {
  return (
    <div style={{ width: "100vw", height: "100vh", background: "black" }}>
      <Canvas camera={{ position: [0, 0, 10] }}>
        
        
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={2} />

        
        <mesh scale={[-100, 100, 100]}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshBasicMaterial
            map={new THREE.TextureLoader().load("/textures/8k_stars_milky_way.jpg")}
            side={THREE.BackSide}
          />
        </mesh>

        
        <Planet
          texture="/textures/8k_earth_daymap.jpg"
          size={2.5}
          position={[0, 0, 0]}
        />

        
        <Planet
          texture="/textures/8k_mars.jpg"
          size={1.4}
          position={[5, 0.5, -1]}
        />

        <Planet
          texture="/textures/8k_jupiter.jpg"
          size={3.5}
          position={[-7, -1, 0]}
        />

        <Planet
          texture="/textures/4k_ceres_fictional.jpg"
          size={1.2}
          position={[3, -2, 1]}
        />

        
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}
