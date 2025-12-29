"use client";

import Planet from "./Planet";

export default function Scene() {
  return (
    <>
      <Planet
        texture="/textures/8k_earth_daymap.jpg"
        size={2.6}
        position={[0, -0.5, -2]}
        speed={0.0015}
      />
    </>
  );
}
