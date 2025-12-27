"use client";

import Planet from "./Planet";
import { useEffect } from "react";
import gsap from "gsap";

export default function Planets() {

  useEffect(() => {
    gsap.fromTo(
      ".planet-obj",
      { z: 10, opacity: 0 },
      {
        z: 0,
        opacity: 1,
        stagger: 0.6,
        duration: 1.3,
        ease: "power2.out"
      }
    );
  }, []);

  return (
    <>
      <group className="planet-obj">
        <Planet texture="/textures/8k_earth_daymap.jpg" size={2.8} position={[0, 0, -2]} />
      </group>

      <group className="planet-obj">
        <Planet texture="/textures/8k_mars.jpg" size={1.5} position={[10, 1, -3]} />
      </group>

      <group className="planet-obj">
        <Planet texture="/textures/8k_jupiter.jpg" size={4} position={[-10, 2.5, -4]} />
      </group>

      <group className="planet-obj">
        <Planet texture="/textures/4k_ceres_fictional.jpg" size={1.3} position={[8, -3, -5]} />
      </group>
    </>
  );
}
