"use client";

import Planet from "./Planet";

export default function Planets() {
  return (
    <>
      {/* MAIN PLANET */}
      <Planet
        texture="/textures/8k_earth_daymap.jpg"
        size={2.8}
        position={[0, 0, -2]}
        speed={0.0015}
      />

      {/* BACKGROUND PLANETS */}
      <Planet
        texture="/textures/8k_mars.jpg"
        size={1.3}
        position={[6, 1, -6]}
        speed={0.0005}
      />

      <Planet
        texture="/textures/8k_jupiter.jpg"
        size={3.8}
        position={[-8, 3, -10]}
        speed={0.0003}
      />
    </>
  );
}
