"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Planets from "./Planets";
import { useEffect } from "react";
import gsap from "gsap";

export default function Hero() {

  useEffect(() => {
    gsap.from(".landing-text", { opacity: 0, y: 50, delay: 2, duration: 1 });
    gsap.from(".cta-btn", { opacity: 0, y: 40, delay: 3, duration: 1 });
  }, []);

  return (
    <section
      style={{
        width: "100vw",
        height: "100vh",
        background: "black",
        position: "relative",
        overflow: "hidden"
      }}
    >

      
      <Canvas camera={{ position: [0, 0, 10] }}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[5, 5, 5]} intensity={2} />
        <Planets />
        <OrbitControls enableZoom={false} />
      </Canvas>

      
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -60%)",
          textAlign: "center",
          color: "white"
        }}
      >
        <h3 className="landing-text" style={{ fontSize: "24px", opacity: 0 }}>
          CodeBase presents
        </h3>

        <h1
          className="landing-text"
          style={{
            fontSize: "64px",
            fontWeight: "bold",
            marginTop: "10px",
            background: "linear-gradient(90deg,#a100ff,#ff00a6)",
            WebkitBackgroundClip: "text",
            color: "transparent",
            opacity: 0
          }}
        >
          HackTheChain 4.0
        </h1>

        <button
          className="cta-btn"
          style={{
            marginTop: "25px",
            padding: "14px 32px",
            borderRadius: "12px",
            border: "none",
            fontSize: "18px",
            background:
              "linear-gradient(90deg,#7b2ff7,#f107a3)",
            color: "white",
            cursor: "pointer",
            opacity: 0
          }}
        >
          Register for Hackathon
        </button>
      </div>
    </section>
  );
}
