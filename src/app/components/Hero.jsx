"use client";

import { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, useTexture } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// ============================================
// NAVBAR COMPONENT
// ============================================
function Navbar() {
  return (
    <nav 
      className="fixed top-0 left-0 w-full h-20 z-50 pointer-events-auto"
      style={{
        background: "rgba(0, 0, 0, 0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(100, 200, 255, 0.15)"
      }}
    >
      <div className="container mx-auto h-full flex items-center justify-between px-8">
        <div className="text-white font-bold text-xl tracking-wide">
          HackTheChain <span className="text-cyan-400">3.0</span>
        </div>
        <div className="hidden md:flex gap-8 text-gray-300 text-sm uppercase tracking-wider">
          <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
          <a href="#domains" className="hover:text-cyan-400 transition-colors">Domains</a>
          <a href="#timeline" className="hover:text-cyan-400 transition-colors">Timeline</a>
          <a href="#stats" className="hover:text-cyan-400 transition-colors">Stats</a>
        </div>
        <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full hover:shadow-lg hover:shadow-cyan-500/50 transition-all text-sm font-semibold">
          Register Now
        </button>
      </div>
    </nav>
  );
}

// ============================================
// PLANET COMPONENT (ENHANCED)
// ============================================
function Planet({ texture, size, position, speed, planetRef }) {
  const mesh = useRef();
  const map = useTexture(texture);

  useFrame(({ clock }) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += speed;
    mesh.current.rotation.x = Math.sin(clock.elapsedTime * 0.3) * 0.03;
  });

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
// ROCKET COMPONENT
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
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.12, 0.18, 1.2, 8]} />
        <meshStandardMaterial color="#e8e8e8" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.7, 0]}>
        <coneGeometry args={[0.12, 0.35, 8]} />
        <meshStandardMaterial color="#ff4444" metalness={0.7} roughness={0.2} />
      </mesh>
      {[0, 120, 240].map((angle, i) => (
        <mesh
          key={i}
          position={[
            Math.sin((angle * Math.PI) / 180) * 0.18,
            -0.5,
            Math.cos((angle * Math.PI) / 180) * 0.18
          ]}
          rotation={[0, (angle * Math.PI) / 180, 0]}
        >
          <boxGeometry args={[0.35, 0.02, 0.25]} />
          <meshStandardMaterial color="#4488ff" metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
      <pointLight position={[0, -0.6, 0]} intensity={0.5} color="#4488ff" distance={2} />
    </group>
  );
}

// ============================================
// 3D SCENE COMPONENT
// ============================================
function Scene({ earthRef, marsRef, jupiterRef, rocketRef }) {
  return (
    <>
      {/* EARTH: Visible on load */}
      <Planet
        texture="/textures/8k_earth_daymap.jpg"
        size={2.6}
        position={[0, -0.5, -2]}
        speed={0.0015}
        planetRef={earthRef}
      />
      
      {/* MARS: Hidden initially - far behind and scaled to zero */}
      <Planet
        texture="/textures/8k_mars.jpg"
        size={2.2}
        position={[-15, -3, -20]}
        speed={0.001}
        planetRef={marsRef}
      />
      
      {/* JUPITER: Hidden initially - extreme depth and scaled to zero */}
      <Planet
        texture="/textures/8k_jupiter.jpg"
        size={3.5}
        position={[20, 5, -30]}
        speed={0.0008}
        planetRef={jupiterRef}
      />
      
      <Rocket rocketRef={rocketRef} />
    </>
  );
}

// ============================================
// HERO SECTION
// ============================================
function Hero() {
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.8 });

    tl.from(".hero-tag", {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    })
    .from(".hero-title", {
      opacity: 0,
      y: 60,
      duration: 1,
      ease: "power3.out",
    }, "-=0.4")
    .from(".hero-subtitle", {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: "power3.out",
    }, "-=0.5")
    .from(".hero-desc", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power3.out",
    }, "-=0.4")
    .from(".hero-btn", {
      opacity: 0,
      scale: 0.9,
      duration: 0.6,
      ease: "back.out(2)",
    }, "-=0.3");
  }, []);

  return (
    <section className="hero-section relative h-screen flex items-center justify-center">
      <div className="pointer-events-none text-center text-white max-w-4xl px-8">
        <p className="hero-tag text-xs uppercase tracking-[0.5em] text-cyan-400 font-semibold mb-4">
          CodeBase presents
        </p>

        <h1 className="hero-title text-7xl md:text-8xl font-black mb-6 leading-tight">
          <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_60px_rgba(100,200,255,0.4)]">
            HackTheChain 3.0
          </span>
        </h1>

        <p className="hero-subtitle text-2xl md:text-3xl font-bold text-gray-200 mb-6">
          The Biggest Hackathon in Kota City
        </p>

        <p className="hero-desc text-base md:text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto mb-10">
          As part of our Tech-Summit organized by TechKnow Society, 
          join the ultimate hackathon for developers of all skill levels! 
          Hack your way to success at HackTheChain 3.0!
        </p>

        <button className="hero-btn pointer-events-auto px-10 py-4 rounded-full text-lg font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-105 transition-all">
          Register Now
        </button>
      </div>
    </section>
  );
}

// ============================================
// SECTION 2: ABOUT (MARS)
// ============================================
function AboutSection() {
  return (
    <section id="about" className="about-section relative h-screen flex items-center justify-center">
      <div className="content-about max-w-3xl px-8 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-transparent bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text mb-8">
          Welcome to the Journey
        </h2>
        
        <div className="space-y-6 text-gray-300 text-base md:text-lg leading-relaxed">
          <p>
            Welcome to <span className="text-orange-400 font-semibold">HackTheChain 3.0</span>, the biggest hackathon in Kota City,
            presented by the <span className="text-white">Indian Institute of Information Technology Kota (IIIT Kota)</span>
            in association with <span className="text-cyan-400">Codebase IIIT Kota</span>.
          </p>
          
          <p className="text-xl text-white font-semibold">
            This hybrid event will be hosted on Devfolio with a prize pool of ₹1,00,000.
          </p>
          
          <div className="pt-4">
            <p className="text-gray-400 mb-4">The hackathon unfolds in two thrilling rounds:</p>
            <div className="space-y-3">
              <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-lg p-4">
                <p className="text-orange-400 font-bold">Round 1 (Code Submission)</p>
                <p className="text-gray-300">February 21st–22nd, 2025</p>
              </div>
              <div className="bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-500/30 rounded-lg p-4">
                <p className="text-orange-400 font-bold">Round 2 (Final Project Showcase)</p>
                <p className="text-gray-300">February 23rd, 2025</p>
              </div>
            </div>
          </div>
          
          <p className="text-gray-200 pt-4 text-lg">
            Join us for an incredible journey where innovation, creativity, and problem-solving come to life!
          </p>
        </div>
      </div>
    </section>
  );
}

// ============================================
// SECTION 3: DOMAINS (JUPITER)
// ============================================
const DOMAINS = [
  {
    title: "WEB DEVELOPMENT",
    description: "Develop innovative solutions using web technologies to solve problems efficiently.",
    color: "from-blue-400 to-cyan-500"
  },
  {
    title: "APP DEVELOPMENT",
    description: "Build impactful applications that bring meaningful innovation to users.",
    color: "from-purple-400 to-pink-500"
  },
  {
    title: "AI / ML",
    description: "Leverage Generative AI and Machine Learning for automation and intelligence.",
    color: "from-green-400 to-emerald-500"
  },
  {
    title: "ETHEREUM & BLOCKCHAIN",
    description: "Build on Ethereum and EVM-compatible ecosystems.",
    color: "from-orange-400 to-amber-500"
  },
  {
    title: "BUSINESS INNOVATION",
    description: "Solve real-world business challenges and create scalable startups.",
    color: "from-red-400 to-rose-500"
  },
  {
    title: "OPEN",
    description: "Boundary-pushing ideas using emerging technologies.",
    color: "from-indigo-400 to-violet-500"
  }
];

function DomainsSection() {
  return (
    <section id="domains" className="domains-section relative h-screen flex items-center justify-center py-20">
      <div className="max-w-6xl px-8 w-full">
        <h2 className="text-5xl md:text-6xl font-bold text-center text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text mb-16">
          Explore the Domains
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOMAINS.map((domain, i) => (
            <div
              key={i}
              className="domain-card group relative bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-white/30 transition-all duration-500"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${domain.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-500`} />
              
              <h3 className={`text-xl font-bold mb-3 bg-gradient-to-r ${domain.color} bg-clip-text text-transparent`}>
                {domain.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {domain.description}
              </p>
              
              <div className="absolute top-4 right-4 w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// SECTION 4: TIMELINE (ORBITAL CHECKPOINTS)
// ============================================
const TIMELINE = [
  { label: "Registration", date: "12-02-2025" },
  { label: "Round 1 Last Date", date: "16-02-2025" },
  { label: "Round 1 Result", date: "17-02-2025" },
  { label: "Round 2", date: "21-02-2025" },
  { label: "Final Result", date: "23-02-2025" }
];

function TimelineSection() {
  return (
    <section id="timeline" className="timeline-section relative h-screen flex items-center justify-center">
      <div className="max-w-4xl px-8 w-full">
        <h2 className="text-5xl md:text-6xl font-bold text-center text-transparent bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text mb-16">
          Mission Timeline
        </h2>
        
        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 transform -translate-x-1/2" />
          
          <div className="space-y-12">
            {TIMELINE.map((milestone, i) => (
              <div
                key={i}
                className={`timeline-item flex items-center gap-8 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`flex-1 ${i % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                    {milestone.label}
                  </h3>
                  <p className="text-cyan-400 font-mono text-lg">
                    {milestone.date}
                  </p>
                </div>
                
                <div className="relative z-10">
                  <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-full shadow-lg shadow-cyan-500/50 animate-pulse" />
                  <div className="absolute inset-0 w-6 h-6 bg-cyan-400/30 rounded-full animate-ping" />
                </div>
                
                <div className="flex-1" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================
// SECTION 5: STATS (HOLOGRAPHIC DISPLAYS)
// ============================================
const STATS = [
  { value: "200+", label: "Registrations" },
  { value: "100+", label: "Offline Participants" },
  { value: "20+", label: "Volunteers" },
  { value: "50+", label: "Projects" }
];

function StatsSection() {
  return (
    <section id="stats" className="stats-section relative h-screen flex items-center justify-center">
      <div className="max-w-5xl px-8 w-full">
        <h2 className="text-5xl md:text-6xl font-bold text-center text-transparent bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text mb-20">
          The Impact
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <div
              key={i}
              className="stat-card group relative text-center"
            >
              <div className="relative bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-8 hover:border-purple-400/60 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative">
                  <p className="text-5xl md:text-6xl font-black text-transparent bg-gradient-to-r from-purple-300 to-pink-400 bg-clip-text mb-4">
                    {stat.value}
                  </p>
                  <p className="text-gray-400 uppercase tracking-wider text-sm font-semibold">
                    {stat.label}
                  </p>
                </div>
                
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================
// MAIN PAGE COMPONENT
// ============================================
export default function SpaceJourney() {
  const earthRef = useRef();
  const marsRef = useRef();
  const jupiterRef = useRef();
  const rocketRef = useRef();
  const containerRef = useRef();

  useEffect(() => {
    const checkRefs = setInterval(() => {
      if (earthRef.current && marsRef.current && jupiterRef.current && rocketRef.current) {
        clearInterval(checkRefs);
        initScrollAnimations();
      }
    }, 100);

    function initScrollAnimations() {
      const earth = earthRef.current;
      const mars = marsRef.current;
      const jupiter = jupiterRef.current;
      const rocket = rocketRef.current;

      // ============================================
      // CRITICAL FIX: SET INITIAL STATES
      // ============================================
      // Mars starts scaled to zero and far away
      gsap.set(mars.scale, { x: 0, y: 0, z: 0 });
      
      // Jupiter starts scaled to zero and far away
      gsap.set(jupiter.scale, { x: 0, y: 0, z: 0 });

      // ============================================
      // MASTER SCROLL TIMELINE
      // ============================================
      const masterTL = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.8,
        }
      });

      // HERO → ABOUT: Earth recedes, Mars EMERGES from side
      masterTL.to(earth.position, {
        z: -10,
        x: -5,
        y: -2,
        duration: 1.2,
        ease: "power2.inOut"
      }, 0)
      .to(earth.scale, {
        x: 0.4,
        y: 0.4,
        z: 0.4,
        duration: 1.2,
        ease: "power2.inOut"
      }, 0)
      // Mars emerges from darkness (side entrance)
      .to(mars.position, {
        x: 1.5,
        y: -0.3,
        z: -3,
        duration: 1.4,
        ease: "power3.out"
      }, 0)
      .to(mars.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 1.4,
        ease: "power3.out"
      }, 0)
      .to(rocket.position, {
        x: -0.5,
        y: 0.8,
        z: -1.5,
        duration: 1.2,
        ease: "power2.inOut"
      }, 0)
      .to(rocket.rotation, {
        z: -Math.PI * 0.15,
        y: Math.PI * 0.5,
        duration: 1.2,
        ease: "power2.inOut"
      }, 0);

      // ABOUT → DOMAINS: Mars recedes, Jupiter EMERGES powerfully
      masterTL.to(mars.position, {
        x: 6,
        z: -14,
        y: 2,
        duration: 1.3,
        ease: "power2.inOut"
      })
      .to(mars.scale, {
        x: 0.3,
        y: 0.3,
        z: 0.3,
        duration: 1.3,
        ease: "power2.inOut"
      }, "<")
      // Jupiter emerges from below/side
      .to(jupiter.position, {
        x: -0.5,
        z: -4.5,
        y: -0.5,
        duration: 1.5,
        ease: "power3.out"
      }, "<")
      .to(jupiter.scale, {
        x: 1,
        y: 1,
        z: 1,
        duration: 1.5,
        ease: "power3.out"
      }, "<")
      .to(rocket.position, {
        x: -3.5,
        y: -0.8,
        z: -3,
        duration: 1.3,
        ease: "sine.inOut"
      }, "<")
      .to(rocket.rotation, {
        z: Math.PI * 0.2,
        y: Math.PI * 0.9,
        duration: 1.3
      }, "<");

      // DOMAINS → TIMELINE: Jupiter shifts to orbital view
      masterTL.to(jupiter.position, {
        x: 4,
        z: -11,
        y: -2.5,
        duration: 1.2,
        ease: "power2.inOut"
      })
      .to(jupiter.scale, {
        x: 0.55,
        y: 0.55,
        z: 0.55,
        duration: 1.2,
        ease: "power2.inOut"
      }, "<")
      .to(rocket.position, {
        x: 0.5,
        y: 1.5,
        z: -5.5,
        duration: 1.2,
        ease: "sine.inOut"
      }, "<")
      .to(rocket.rotation, {
        z: -Math.PI * 0.08,
        y: Math.PI * 1.3,
        duration: 1.2
      }, "<");

      // TIMELINE → STATS: All planets recede to deep space
      masterTL.to(earth.position, {
        x: -7,
        z: -22,
        y: 3,
        duration: 1.3,
        ease: "power2.inOut"
      })
      .to(earth.scale, {
        x: 0.2,
        y: 0.2,
        z: 0.2,
        duration: 1.3
      }, "<")
      .to(mars.position, {
        x: 0,
        z: -18,
        y: -4,
        duration: 1.3,
        ease: "power2.inOut"
      }, "<")
      .to(mars.scale, {
        x: 0.15,
        y: 0.15,
        z: 0.15,
        duration: 1.3
      }, "<")
      .to(jupiter.position, {
        x: 7,
        z: -24,
        y: 1.5,
        duration: 1.3,
        ease: "power2.inOut"
      }, "<")
      .to(jupiter.scale, {
        x: 0.3,
        y: 0.3,
        z: 0.3,
        duration: 1.3
      }, "<")
      .to(rocket.position, {
        x: 0,
        y: 0.2,
        z: -9,
        duration: 1.3,
        ease: "power3.inOut"
      }, "<")
      .to(rocket.rotation, {
        z: 0,
        y: Math.PI * 1.7,
        duration: 1.3
      }, "<");

      // ============================================
      // CONTENT FADE ANIMATIONS
      // ============================================
      const sections = [
        { selector: ".about-section .content-about", start: "top center", end: "center center" },
        { selector: ".domains-section", start: "top center", end: "center center" },
        { selector: ".timeline-section", start: "top center", end: "center center" },
        { selector: ".stats-section", start: "top center", end: "center center" }
      ];

      sections.forEach(({ selector, start, end }) => {
        const element = document.querySelector(selector);
        if (!element) return;

        gsap.fromTo(element,
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            scrollTrigger: {
              trigger: element,
              start,
              end,
              scrub: 1.5,
            }
          }
        );

        gsap.to(element, {
          opacity: 0,
          y: -50,
          scrollTrigger: {
            trigger: element,
            start: "center center",
            end: "bottom top",
            scrub: 1.5
          }
        });
      });

      // Domain cards stagger
      gsap.utils.toArray(".domain-card").forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, scale: 0.8, y: 40 },
          {
            opacity: 1,
            scale: 1,
            y: 0,
            scrollTrigger: {
              trigger: ".domains-section",
              start: "top center",
              end: "center center",
              scrub: 1.5,
            },
            delay: i * 0.05
          }
        );
      });

      // Timeline items
      gsap.utils.toArray(".timeline-item").forEach((item, i) => {
        gsap.fromTo(item,
          { opacity: 0, x: i % 2 === 0 ? -60 : 60 },
          {
            opacity: 1,
            x: 0,
            scrollTrigger: {
              trigger: ".timeline-section",
              start: "top center",
              end: "center center",
              scrub: 1.5,
            },
            delay: i * 0.05
          }
        );
      });

      // Stats cards
      gsap.utils.toArray(".stat-card").forEach((card, i) => {
        gsap.fromTo(card,
          { opacity: 0, scale: 0.6 },
          {
            opacity: 1,
            scale: 1,
            scrollTrigger: {
              trigger: ".stats-section",
              start: "top center",
              end: "center center",
              scrub: 1.5,
            },
            delay: i * 0.08
          }
        );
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
          <ambientLight intensity={0.3} />
          <directionalLight position={[5, 5, 5]} intensity={1.8} />
          <pointLight position={[-5, -5, -5]} intensity={0.5} color="#4488ff" />
          <Stars radius={100} depth={50} count={5000} factor={4} fade />
          <Scene 
            earthRef={earthRef} 
            marsRef={marsRef} 
            jupiterRef={jupiterRef} 
            rocketRef={rocketRef} 
          />
        </Canvas>
      </div>

      {/* Scroll Content */}
      <div className="relative z-10">
        <Hero />
        <AboutSection />
        <DomainsSection />
        <TimelineSection />
        <StatsSection />
        
        {/* Final spacer */}
        <div className="h-screen flex items-center justify-center">
          <p className="text-gray-500 text-sm uppercase tracking-widest">
            End of transmission
          </p>
        </div>
      </div>
    </div>
  );
}