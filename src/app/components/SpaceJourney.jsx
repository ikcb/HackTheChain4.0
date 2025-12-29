"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, useTexture } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ============================================
// NAVBAR COMPONENT (FIXED LAYERING)
// ============================================
function Navbar() {
  return (
    <nav 
      className="fixed top-0 left-0 w-full h-20 z-50 pointer-events-auto"
      style={{
        background: "rgba(0, 0, 0, 0.8)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
      }}
    >
      <div className="container mx-auto h-full flex items-center justify-between px-8">
        <div className="text-white font-bold text-xl">HackTheChain 4.0</div>
        <div className="flex gap-8 text-gray-300">
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Tracks</a>
          <a href="#" className="hover:text-white transition-colors">Schedule</a>
          <button className="px-6 py-2 bg-cyan-500 text-white rounded-full hover:bg-cyan-400 transition-colors">
            Register
          </button>
        </div>
      </div>
    </nav>
  );
}

// ============================================
// PLANET COMPONENT (EXISTING - ENHANCED)
// ============================================
function Planet({ texture, size, position, speed, planetRef }) {
  const mesh = useRef();
  const map = useTexture(texture);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += speed;
    mesh.current.rotation.x = Math.sin(clock.elapsedTime * 0.3) * 0.03;
  });

  // Expose mesh to parent for GSAP control
  useEffect(() => {
    if (planetRef && mesh.current) {
      planetRef.current = mesh.current;
    }
  }, [planetRef]);

  return (
    <mesh ref={mesh} position={position}>
      <sphereGeometry args={[size, 64, 64]} />
      <meshStandardMaterial map={map} />
    </mesh>
  );
}

// ============================================
// ROCKET COMPONENT (NEW)
// ============================================
function Rocket({ rocketRef }) {
  const mesh = useRef();

  useEffect(() => {
    if (rocketRef && mesh.current) {
      rocketRef.current = mesh.current;
    }
  }, [rocketRef]);

  return (
    <group ref={mesh} position={[4, 1, 2]} rotation={[0, Math.PI * 0.25, 0]}>
      {/* Rocket body */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.15, 1, 8]} />
        <meshStandardMaterial color="#e0e0e0" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Nose cone */}
      <mesh position={[0, 0.6, 0]}>
        <coneGeometry args={[0.1, 0.3, 8]} />
        <meshStandardMaterial color="#ff4444" metalness={0.6} roughness={0.3} />
      </mesh>
      {/* Fins */}
      {[0, 120, 240].map((angle, i) => (
        <mesh
          key={i}
          position={[
            Math.sin((angle * Math.PI) / 180) * 0.15,
            -0.4,
            Math.cos((angle * Math.PI) / 180) * 0.15
          ]}
          rotation={[0, (angle * Math.PI) / 180, 0]}
        >
          <boxGeometry args={[0.3, 0.01, 0.2]} />
          <meshStandardMaterial color="#4444ff" metalness={0.7} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

// ============================================
// 3D SCENE COMPONENT (ENHANCED)
// ============================================
function Scene({ earthRef, rocketRef }) {
  return (
    <>
      <Planet
        texture="/textures/8k_earth_daymap.jpg"
        size={2.6}
        position={[0, -0.5, -2]}
        speed={0.0015}
        planetRef={earthRef}
      />
      <Rocket rocketRef={rocketRef} />
    </>
  );
}

// ============================================
// HERO SECTION (ENHANCED)
// ============================================
function Hero({ earthRef, rocketRef }) {
  const heroTextRef = useRef();

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    tl.from(".hero-text", {
      opacity: 0,
      y: 60,
      duration: 1,
      stagger: 0.2,
      ease: "power3.out",
    }).from(".hero-btn", {
      opacity: 0,
      scale: 0.85,
      duration: 0.6,
      ease: "back.out(1.7)",
    });
  }, []);

  return (
    <section className="relative w-full h-screen">
      {/* Canvas with pointer-events: none for navbar clickability */}
      <div className="absolute inset-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 9], fov: 50 }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={2} />
          <Stars radius={100} depth={50} count={4000} factor={4} fade />
          <Scene earthRef={earthRef} rocketRef={rocketRef} />
        </Canvas>
      </div>

      {/* Text Overlay */}
      <div 
        ref={heroTextRef}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center text-white"
      >
        <p className="hero-text text-sm uppercase tracking-[0.4em] text-gray-400">
          CodeBase Presents
        </p>

        <h1 className="hero-text mt-4 text-6xl md:text-7xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(0,200,255,0.35)]">
          HackTheChain 4.0
        </h1>

        <p className="hero-text mt-6 max-w-xl text-gray-300 text-sm md:text-base">
          The biggest blockchain hackathon in Kota.  
          Build. Innovate. Launch into the future.
        </p>

        <button className="hero-btn pointer-events-auto mt-10 px-8 py-4 rounded-full text-lg bg-gradient-to-r from-cyan-500 to-blue-600 shadow-xl hover:shadow-2xl transition-shadow">
          Register Now
        </button>
      </div>
    </section>
  );
}

// ============================================
// SCROLL SECTIONS (5 CHAPTERS)
// ============================================
const SECTIONS = [
  {
    id: "innovation",
    title: "Innovation Awaits",
    description: "Push the boundaries of blockchain technology",
    color: "from-purple-400 to-pink-600",
    direction: "left"
  },
  {
    id: "collaboration",
    title: "Build Together",
    description: "Connect with talented developers and mentors",
    color: "from-green-400 to-cyan-600",
    direction: "right"
  },
  {
    id: "prizes",
    title: "Win Big",
    description: "Compete for prizes worth ₹5 Lakhs+",
    color: "from-yellow-400 to-orange-600",
    direction: "top"
  },
  {
    id: "tracks",
    title: "Multiple Tracks",
    description: "DeFi, NFTs, DAOs, and more",
    color: "from-blue-400 to-indigo-600",
    direction: "bottom"
  },
  {
    id: "launch",
    title: "Launch Your Future",
    description: "Turn your hack into a real product",
    color: "from-red-400 to-purple-600",
    direction: "left"
  }
];

function ScrollSection({ section, index }) {
  const sectionRef = useRef();
  const contentRef = useRef();

  const getDirectionStyles = (direction) => {
    const styles = {
      left: { x: -100, opacity: 0 },
      right: { x: 100, opacity: 0 },
      top: { y: -100, opacity: 0 },
      bottom: { y: 100, opacity: 0 }
    };
    return styles[direction];
  };

  return (
    <section 
      ref={sectionRef}
      className="scroll-section relative h-screen flex items-center justify-center"
      data-section={index}
    >
      <div 
        ref={contentRef}
        className="content-box max-w-2xl text-center px-8 pointer-events-none"
      >
        <h2 className={`text-5xl md:text-6xl font-bold bg-gradient-to-r ${section.color} bg-clip-text text-transparent mb-6`}>
          {section.title}
        </h2>
        <p className="text-xl text-gray-300">
          {section.description}
        </p>
      </div>
    </section>
  );
}

// ============================================
// MAIN PAGE COMPONENT
// ============================================
export default function SpaceJourney() {
  const earthRef = useRef();
  const rocketRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    // Wait for refs to be ready
    const checkRefs = setInterval(() => {
      if (earthRef.current && rocketRef.current) {
        clearInterval(checkRefs);
        initScrollAnimations();
      }
    }, 100);

    function initScrollAnimations() {
      const earth = earthRef.current;
      const rocket = rocketRef.current;

      // ============================================
      // MASTER SCROLL TIMELINE
      // ============================================
      const masterTL = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
          // markers: true // Debug only
        }
      });

      // HERO → SECTION 1: Earth recedes, rocket curves
      masterTL.to(earth.position, {
        z: -8,
        x: -3,
        duration: 1,
        ease: "power2.inOut"
      }, 0)
      .to(earth.scale, {
        x: 0.6,
        y: 0.6,
        z: 0.6,
        duration: 1,
        ease: "power2.inOut"
      }, 0)
      .to(rocket.position, {
        x: 0,
        y: 0,
        z: -2,
        duration: 1,
        ease: "power3.inOut"
      }, 0)
      .to(rocket.rotation, {
        z: -Math.PI * 0.15,
        duration: 1,
        ease: "power2.inOut"
      }, 0);

      // SECTION 1 → 2: Rocket curves right
      masterTL.to(earth.position, {
        x: 2,
        z: -12,
        duration: 1,
        ease: "power2.inOut"
      })
      .to(rocket.position, {
        x: -2,
        y: -1,
        z: -4,
        duration: 1,
        ease: "sine.inOut"
      }, "<")
      .to(rocket.rotation, {
        z: Math.PI * 0.1,
        y: Math.PI * 0.5,
        duration: 1
      }, "<");

      // SECTION 2 → 3: Rocket swoops down
      masterTL.to(earth.position, {
        x: -2,
        y: 1,
        z: -10,
        duration: 1,
        ease: "power2.inOut"
      })
      .to(rocket.position, {
        x: 1,
        y: -2,
        z: -6,
        duration: 1,
        ease: "sine.inOut"
      }, "<")
      .to(rocket.rotation, {
        z: -Math.PI * 0.2,
        y: Math.PI * 0.8,
        duration: 1
      }, "<");

      // SECTION 3 → 4: Rocket rises
      masterTL.to(earth.position, {
        x: 1,
        y: -1,
        z: -14,
        duration: 1,
        ease: "power2.inOut"
      })
      .to(rocket.position, {
        x: -1,
        y: 2,
        z: -8,
        duration: 1,
        ease: "sine.inOut"
      }, "<")
      .to(rocket.rotation, {
        z: Math.PI * 0.15,
        y: Math.PI * 1.2,
        duration: 1
      }, "<");

      // SECTION 4 → 5: Final approach
      masterTL.to(earth.position, {
        x: 0,
        y: 0,
        z: -18,
        duration: 1,
        ease: "power2.inOut"
      })
      .to(earth.scale, {
        x: 0.3,
        y: 0.3,
        z: 0.3,
        duration: 1,
        ease: "power2.inOut"
      }, "<")
      .to(rocket.position, {
        x: 0,
        y: 0,
        z: -10,
        duration: 1,
        ease: "power3.inOut"
      }, "<")
      .to(rocket.rotation, {
        z: 0,
        y: Math.PI * 1.5,
        duration: 1
      }, "<");

      // ============================================
      // CONTENT ANIMATIONS (FADE IN/OUT PER SECTION)
      // ============================================
      const sections = gsap.utils.toArray(".scroll-section");
      
      sections.forEach((section, i) => {
        const content = section.querySelector(".content-box");
        
        gsap.fromTo(content,
          {
            opacity: 0,
            y: 50
          },
          {
            opacity: 1,
            y: 0,
            scrollTrigger: {
              trigger: section,
              start: "top center",
              end: "center center",
              scrub: 1,
              // markers: true
            }
          }
        );

        gsap.to(content, {
          opacity: 0,
          y: -50,
          scrollTrigger: {
            trigger: section,
            start: "center center",
            end: "bottom top",
            scrub: 1
          }
        });
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative bg-black">
      <Navbar />
      
      {/* Fixed Canvas Layer */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Canvas camera={{ position: [0, 0, 9], fov: 50 }}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[5, 5, 5]} intensity={2} />
          <Stars radius={100} depth={50} count={4000} factor={4} fade />
          <Scene earthRef={earthRef} rocketRef={rocketRef} />
        </Canvas>
      </div>

      {/* Scroll Content */}
      <div className="relative z-10">
        <Hero earthRef={earthRef} rocketRef={rocketRef} />
        
        {SECTIONS.map((section, index) => (
          <ScrollSection key={section.id} section={section} index={index} />
        ))}

        {/* Final spacer */}
        <div className="h-screen" />
      </div>
    </div>
  );
}