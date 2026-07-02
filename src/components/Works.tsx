import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Github, ExternalLink, Play, X, Sliders, PlayCircle } from "lucide-react";
import { projects } from "../data";
import { Project } from "../types";

interface CardProps {
  project: Project;
  index: number;
  onOpenDemo: (id: string) => void;
  key?: string;
}

function ProjectCard({ project, index, onOpenDemo }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    // Mouse coords relative to card
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Calculate rotation angles (max tilt ~12 degrees)
    const rotateX = ((mouseY / height) - 0.5) * -12;
    const rotateY = ((mouseX / width) - 0.5) * 12;

    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transformStyle: "preserve-3d",
        transition: "transform 0.1s ease-out, border-color 0.3s, box-shadow 0.3s",
      }}
      className="bg-[#1d1836] border border-white/5 rounded-[20px] p-5 w-full md:max-w-[360px] shadow-[0_35px_120px_-15px_rgba(5,8,22,0.9)] hover:border-brand-purple/30 hover:shadow-[0_20px_50px_rgba(145,94,255,0.15)] flex flex-col justify-between glass-glow"
    >
      <div style={{ transform: "translateZ(30px)" }}>
        {/* Project Image */}
        <div className="relative w-full h-[230px] rounded-2xl overflow-hidden shadow-lg border border-white/5 bg-deep-navy">
          <img
            src={project.imageUrl}
            alt={project.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />

          {/* Source Code link floating top-right */}
          <div className="absolute inset-0 flex justify-end m-3 card-img_hover">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-[#151030]/90 backdrop-blur-sm border border-white/10 flex justify-center items-center cursor-pointer hover:bg-brand-purple hover:scale-110 transition-all text-white shadow-md"
              aria-label="View Source on GitHub"
            >
              <Github size={18} />
            </a>
          </div>
        </div>

        {/* Info */}
        <div className="mt-5">
          <h3 className="text-white font-bold text-[24px] leading-tight">
            {project.name}
          </h3>
          <p className="text-light-lavender text-[14px] leading-[22px] mt-2 line-clamp-4">
            {project.description}
          </p>
        </div>
      </div>

      {/* Tags and Interactive Demo Actions */}
      <div className="mt-6" style={{ transform: "translateZ(15px)" }}>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={`${project.id}-${tag.name}`}
              className={`text-xs font-semibold uppercase tracking-wider ${tag.color}`}
            >
              #{tag.name}
            </span>
          ))}
        </div>

        <button
          onClick={() => onOpenDemo(project.id)}
          className="w-full bg-[#151030] hover:bg-brand-purple text-white border border-brand-purple/30 hover:border-transparent py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all hover:shadow-[0_4px_15px_rgba(145,94,255,0.25)] hover:scale-[1.02] cursor-pointer"
        >
          <Play size={16} />
          Interactive Simulator
        </button>
      </div>
    </motion.div>
  );
}

export default function Works() {
  const [activeDemoId, setActiveDemoId] = useState<string | null>(null);

  return (
    <section id="projects" className="relative max-w-7xl mx-auto px-6 md:px-12 py-24 z-10 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-[20%] left-[-10%] w-[45%] h-[45%] rounded-full bg-brand-purple/5 blur-[140px] pointer-events-none" />

      {/* Introductions */}
      <div className="text-left mb-16">
        <span className="text-[14px] font-semibold text-light-lavender uppercase tracking-widest block mb-2">
          My creative portfolio
        </span>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] leading-tight">
          Featured Works<span className="text-brand-purple">.</span>
        </h2>
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-light-lavender text-[17px] leading-[30px] max-w-3xl mb-16"
      >
        The following projects showcase my ability to solve complex technical tasks, coordinate advanced logic, and program gorgeous interactive graphics. Each project features its own real, client-side <strong>Interactive Simulator</strong> built directly into this portfolio. Click any simulator button to boot up the environment and test the engineering.
      </motion.p>

      {/* Cards Grid */}
      <div className="flex flex-wrap justify-center md:justify-start gap-7 md:gap-10">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onOpenDemo={setActiveDemoId}
          />
        ))}
      </div>

      {/* Simulator Overlays Modal Manager */}
      <AnimatePresence>
        {activeDemoId && (
          <DemoModal id={activeDemoId} onClose={() => setActiveDemoId(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}

/* ==========================================
   SIMULATORS & MODAL COMPONENT
   ========================================== */

function DemoModal({ id, onClose }: { id: string; onClose: () => void }) {
  const project = projects.find((p) => p.id === id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#050816]/95 backdrop-blur-md flex justify-center items-center p-4 md:p-6"
    >
      <motion.div
        initial={{ scale: 0.95, y: 15 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, y: -15 }}
        transition={{ type: "spring", damping: 25, stiffness: 350 }}
        className="bg-[#1d1836] border border-white/10 rounded-[24px] shadow-[0_35px_120px_-15px_rgba(0,0,0,0.8)] w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* Modal Header */}
        <div className="px-6 py-5 border-b border-white/5 flex justify-between items-center bg-[#151030]/80">
          <div>
            <h3 className="text-white text-xl font-black flex items-center gap-2">
              <PlayCircle className="text-brand-purple" size={20} />
              {project?.name} - Simulator
            </h3>
            <span className="text-xs text-light-lavender font-mono uppercase tracking-wider">
              SANDBOX SIMULATION ENVIRONMENT
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#1d1836] hover:bg-brand-purple text-white hover:scale-105 transition-all cursor-pointer"
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Modal Body / Active Sandbox Simulator */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          {id === "project-1" && <SpaceSyncSimulator />}
          {id === "project-2" && <NeuralCanvasSimulator />}
          {id === "project-3" && <VelocityParticleSimulator />}
          {id === "project-4" && <GeminiAgentSimulator />}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* 1. SpaceSync 3D Hub Simulator (Dynamic Interactive 3D Perspective Grid) */
function SpaceSyncSimulator() {
  const [cubes, setCubes] = useState<{ x: number; y: number; z: number; size: number; id: number }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Pre-seed with some 3D cubes
  useEffect(() => {
    setCubes([
      { x: -100, y: -50, z: -50, size: 60, id: 1 },
      { x: 100, y: 80, z: 50, size: 45, id: 2 },
      { x: 0, y: -100, z: -100, size: 50, id: 3 },
    ]);
  }, []);

  const handleSpawn = () => {
    const rx = (Math.random() - 0.5) * 300;
    const ry = (Math.random() - 0.5) * 200;
    const rz = (Math.random() - 0.5) * 150;
    const size = Math.floor(Math.random() * 30) + 30;
    setCubes([...cubes, { x: rx, y: ry, z: rz, size, id: Date.now() }]);
  };

  const clearSandbox = () => setCubes([]);

  return (
    <div className="flex flex-col h-full gap-5">
      <p className="text-light-lavender text-sm leading-relaxed mb-2">
        <strong>Interactive 3D Grid Engine:</strong> Click "Spawn 3D Node" to instantiate high-contrast cubes in a virtual perspective field. Hover to test CSS 3D Depth.
      </p>

      <div className="flex gap-3 mb-2">
        <button
          onClick={handleSpawn}
          className="bg-brand-purple hover:bg-brand-purple/90 text-white font-bold py-2.5 px-5 rounded-xl text-sm transition-all cursor-pointer shadow-[0_4px_10px_rgba(145,94,255,0.25)]"
        >
          Spawn 3D Node
        </button>
        <button
          onClick={clearSandbox}
          className="border border-white/10 hover:border-white/30 text-white font-bold py-2.5 px-5 rounded-xl text-sm transition-all cursor-pointer"
        >
          Clear Workspace
        </button>
      </div>

      {/* Grid Canvas Sandbox with CSS 3D perspective */}
      <div
        ref={containerRef}
        style={{ perspective: "400px" }}
        className="w-full h-[320px] bg-base-dark border border-white/5 rounded-2xl relative overflow-hidden flex items-center justify-center cursor-crosshair shadow-inner"
      >
        {/* Holographic grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(145,94,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(145,94,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

        {/* Projected 3D elements */}
        {cubes.map((c) => {
          // Perspective scale logic
          const scale = 300 / (300 + c.z);
          return (
            <motion.div
              key={c.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: scale, opacity: 1 }}
              whileHover={{ rotateY: 180, scale: scale * 1.1 }}
              transition={{ duration: 0.5, rotateY: { duration: 1 } }}
              style={{
                position: "absolute",
                transform: `translate3d(${c.x}px, ${c.y}px, ${c.z}px)`,
                width: `${c.size}px`,
                height: `${c.size}px`,
                transformStyle: "preserve-3d",
              }}
              className="bg-gradient-to-tr from-brand-purple/80 to-cyan-400/80 rounded-lg flex items-center justify-center text-white text-[10px] font-bold border border-white/20 select-none cursor-grab active:cursor-grabbing shadow-[0_10px_30px_rgba(145,94,255,0.4)]"
            >
              3D Cube
            </motion.div>
          );
        })}

        {cubes.length === 0 && (
          <span className="text-light-lavender/30 text-sm font-semibold uppercase tracking-wider select-none">
            EMPTY 3D FIELD
          </span>
        )}
      </div>
    </div>
  );
}

/* 2. Neural Canvas Art Simulator (Context-driven custom particle fluid) */
function NeuralCanvasSimulator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [prompt, setPrompt] = useState("Vibrant space aurora");
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = 250);

    // Particle class for aurora simulation
    class WaveParticle {
      x: number;
      y: number;
      color: string;
      angle: number;
      speed: number;
      rad: number;

      constructor(x: number, y: number, color: string) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = Math.random() * 1.5 + 0.5;
        this.rad = Math.random() * 3 + 1.5;
      }

      update() {
        this.angle += 0.02 * speed;
        this.y += Math.sin(this.angle) * 0.4 * speed;
        this.x += this.speed * speed;
        if (this.x > width) this.x = 0;
      }

      draw() {
        ctx!.fillStyle = this.color;
        ctx!.shadowBlur = this.rad * 2;
        ctx!.shadowColor = this.color;
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.rad, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    const particles: WaveParticle[] = [];

    // Parse colors from prompt to simulate "generative colors"
    const getPromptColors = (txt: string) => {
      const val = txt.toLowerCase();
      if (val.includes("ocean") || val.includes("blue") || val.includes("water")) {
        return ["#00ffff", "#0088ff", "#00ff88"];
      }
      if (val.includes("fire") || val.includes("lava") || val.includes("orange") || val.includes("red")) {
        return ["#ff4400", "#ffaa00", "#ff2200"];
      }
      if (val.includes("green") || val.includes("aurora") || val.includes("nature")) {
        return ["#00ff66", "#33ffaa", "#99ff00"];
      }
      // default cosmic palette
      return ["#915eff", "#00d9ff", "#ff00ee"];
    };

    const colors = getPromptColors(prompt);
    for (let i = 0; i < 150; i++) {
      particles.push(
        new WaveParticle(
          Math.random() * width,
          height / 2 + (Math.random() - 0.5) * 80,
          colors[i % colors.length]
        )
      );
    }

    const draw = () => {
      // translucent clear for nice trail decay effect
      ctx.fillStyle = "rgba(5, 8, 22, 0.15)";
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // reset shadow
      ctx.shadowBlur = 0;

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [prompt, speed]);

  return (
    <div className="flex flex-col h-full gap-5">
      <p className="text-light-lavender text-sm leading-relaxed">
        <strong>Natural Language Canvas Processor:</strong> Type visual descriptors (e.g., "Ocean current", "Lava eruption", "Cosmic purple") to generate reactive fluid behaviors.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-light-lavender text-xs font-semibold uppercase block mb-1">
            Canvas Prompt Style
          </label>
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full bg-[#151030] border border-white/5 text-white py-2.5 px-4 rounded-xl text-sm focus:outline-none focus:border-brand-purple"
          />
        </div>
        <div>
          <label className="text-light-lavender text-xs font-semibold uppercase block mb-1">
            Wave speed multiplier: {speed}x
          </label>
          <input
            type="range"
            min="0.1"
            max="3"
            step="0.1"
            value={speed}
            onChange={(e) => setSpeed(parseFloat(e.target.value))}
            className="w-full accent-brand-purple cursor-pointer mt-3"
          />
        </div>
      </div>

      <div className="w-full bg-base-dark border border-white/5 rounded-2xl overflow-hidden relative shadow-inner">
        <div className="absolute top-3 left-4 text-[10px] font-mono text-cyan-400 bg-[#151030]/90 px-3 py-1 rounded-full border border-white/5">
          ACTIVE GENERATIVE WAVE: {prompt.toUpperCase()}
        </div>
        <canvas ref={canvasRef} className="w-full" />
      </div>
    </div>
  );
}

/* 3. Velocity Particle Engine (High-performance particle engine physics) */
function VelocityParticleSimulator() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gravity, setGravity] = useState(0);
  const [particleCount, setParticleCount] = useState(500);
  const particlesRef = useRef<any[]>([]);

  class Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;

    constructor(x: number, y: number) {
      this.x = x;
      this.y = y;
      // High velocity scatter
      this.vx = (Math.random() - 0.5) * 8;
      this.vy = (Math.random() - 0.5) * 8 - 2;
      this.size = Math.random() * 3 + 1;
      this.color = Math.random() > 0.5 ? "#915eff" : "#00d9ff";
    }

    update(grav: number, w: number, h: number) {
      this.vy += grav; // Apply sandbox gravity
      this.x += this.vx;
      this.y += this.vy;

      // Bounce walls
      if (this.x < 0 || this.x > w) this.vx *= -0.9;
      if (this.y < 0 || this.y > h) {
        this.vy *= -0.8;
        this.y = Math.max(0, Math.min(h, this.y));
      }
    }

    draw(ctx: CanvasRenderingContext2D) {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = 250);

    // Seed initial batch of particles
    particlesRef.current = [];
    for (let i = 0; i < particleCount; i++) {
      particlesRef.current.push(new Particle(width / 2, height / 2));
    }

    // Handle mouse/canvas click to blast particles
    const handleCanvasClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      // Blast 50 sparks
      for (let i = 0; i < 50; i++) {
        const p = new Particle(clickX, clickY);
        // Force explosion vectors
        p.vx = (Math.random() - 0.5) * 12;
        p.vy = (Math.random() - 0.5) * 12;
        particlesRef.current.push(p);
      }

      // Cap count to prevent frame drops
      if (particlesRef.current.length > 1500) {
        particlesRef.current.splice(0, 100);
      }
    };

    canvas.addEventListener("mousedown", handleCanvasClick);

    const draw = () => {
      ctx.fillStyle = "rgba(5, 8, 22, 0.25)";
      ctx.fillRect(0, 0, width, height);

      // Connect near points to show engine performance
      ctx.lineWidth = 0.3;
      for (let i = 0; i < particlesRef.current.length; i++) {
        const p1 = particlesRef.current[i];
        p1.update(gravity, width, height);
        p1.draw(ctx);

        // Standard link mesh (only for first 100 particles to avoid lag)
        if (i < 120) {
          for (let j = i + 1; j < Math.min(120, particlesRef.current.length); j++) {
            const p2 = particlesRef.current[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = dx * dx + dy * dy;

            if (dist < 1600) {
              ctx.strokeStyle = "rgba(145, 94, 255, 0.15)";
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      canvas.removeEventListener("mousedown", handleCanvasClick);
    };
  }, [gravity, particleCount]);

  const handleBurst = () => {
    // Blast 100 sparks in center
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.width;
    const h = canvas.height;
    for (let i = 0; i < 150; i++) {
      particlesRef.current.push(new Particle(w / 2, h / 2));
    }
  };

  return (
    <div className="flex flex-col h-full gap-5">
      <p className="text-light-lavender text-sm leading-relaxed">
        <strong>Interactive Gravitational Physics:</strong> Click inside the active canvas area to trigger custom velocity particle explosions, or tweak gravitational sliders.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
        <div>
          <label className="text-light-lavender text-xs font-semibold uppercase block mb-1">
            Force Gravity: {gravity.toFixed(2)}
          </label>
          <input
            type="range"
            min="-0.2"
            max="0.5"
            step="0.05"
            value={gravity}
            onChange={(e) => setGravity(parseFloat(e.target.value))}
            className="w-full accent-brand-purple cursor-pointer mt-2"
          />
        </div>
        <div>
          <label className="text-light-lavender text-xs font-semibold uppercase block mb-1">
            Particle Count: {particlesRef.current.length}
          </label>
          <button
            onClick={() => {
              particlesRef.current = [];
            }}
            className="w-full text-center py-1.5 bg-[#151030] border border-white/5 text-white hover:text-brand-purple rounded-xl text-xs transition-all cursor-pointer font-bold"
          >
            Clear Sparks
          </button>
        </div>
        <div>
          <label className="text-light-lavender text-xs font-semibold uppercase block mb-1">
            Engine Burst
          </label>
          <button
            onClick={handleBurst}
            className="w-full bg-brand-purple text-center py-2 text-white font-bold rounded-xl text-xs transition-all cursor-pointer shadow-[0_4px_10px_rgba(145,94,255,0.25)]"
          >
            Trigger 150 Burst
          </button>
        </div>
      </div>

      <div className="w-full bg-base-dark border border-white/5 rounded-2xl overflow-hidden relative shadow-inner">
        <div className="absolute top-3 right-4 text-[9px] font-mono text-cyan-400 bg-[#151030]/90 px-3 py-1 rounded-full border border-white/5 select-none pointer-events-none">
          CLICK CANVAS TO SPARK
        </div>
        <canvas ref={canvasRef} className="w-full cursor-crosshair" />
      </div>
    </div>
  );
}

/* 4. Gemini Agent Orchestrator Simulator (Multi-agent console simulator) */
function GeminiAgentSimulator() {
  const [agents, setAgents] = useState([
    { id: "nex3d", name: "Nexa3D", role: "3D Render pipelines", thinkingLevel: "High", active: true },
    { id: "mindai", name: "MindAI", role: "Neural classification", thinkingLevel: "Low", active: false },
    { id: "fspec", name: "FrontSpec", role: "Interactive optimization", thinkingLevel: "High", active: true },
  ]);
  const [logs, setLogs] = useState<string[]>([]);
  const logBoxRef = useRef<HTMLDivElement>(null);

  // Auto scroll logs
  useEffect(() => {
    if (logBoxRef.current) {
      logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight;
    }
  }, [logs]);

  // Seed logs
  useEffect(() => {
    setLogs([
      "[SYSTEM] Initializing Agent Orchestrator sandbox...",
      "[Nexa3D] Connection established. Loading golden mesh structures.",
      "[FrontSpec] Initializing frame buffer pipeline at port 3000.",
    ]);
  }, []);

  // Periodic random logs simulator
  useEffect(() => {
    const messages = [
      "[Nexa3D] Perspective scale modified. Recalculating scale matrix.",
      "[FrontSpec] Re-rendering DOM canvas: total 1,240 layout nodes processed.",
      "[MindAI] Natural language query parsed: 'starry vortex colors'. Routing to wave generator.",
      "[SYSTEM] Performance score solid at 60 FPS. Zero memory leak detected.",
      "[Nexa3D] Gravity variables changed. Projecting coordinates with offset.",
    ];

    const timer = setInterval(() => {
      const activeAgents = agents.filter((a) => a.active);
      if (activeAgents.length === 0) return;

      const randomMsg = messages[Math.floor(Math.random() * messages.length)];
      setLogs((prev) => [...prev, randomMsg]);
    }, 3500);

    return () => clearInterval(timer);
  }, [agents]);

  const toggleAgent = (id: string) => {
    setAgents(
      agents.map((a) => {
        if (a.id === id) {
          const nextState = !a.active;
          setLogs((prev) => [
            ...prev,
            `[SYSTEM] Agent '${a.name}' status set to: ${nextState ? "ACTIVE" : "INACTIVE"}.`,
          ]);
          return { ...a, active: nextState };
        }
        return a;
      })
    );
  };

  return (
    <div className="flex flex-col h-full gap-5">
      <p className="text-light-lavender text-sm leading-relaxed">
        <strong>Multi-Agent Orchestration Console:</strong> Simulate and monitor active generative agent loops, coordinate thinking levels, and watch live operation logs.
      </p>

      {/* Control panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {agents.map((agent) => (
          <div
            key={agent.id}
            className={`border p-4 rounded-2xl flex flex-col justify-between transition-all duration-300 ${
              agent.active
                ? "bg-[#151030] border-brand-purple/40 shadow-md"
                : "bg-base-dark/50 border-white/5 opacity-60"
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-bold text-base">{agent.name}</span>
                <span
                  className={`text-[10px] font-bold uppercase tracking-wider py-0.5 px-2.5 rounded-full ${
                    agent.active ? "bg-green-500/10 text-green-400" : "bg-red-500/10 text-red-400"
                  }`}
                >
                  {agent.active ? "ACTIVE" : "OFF"}
                </span>
              </div>
              <p className="text-xs text-light-lavender font-medium">{agent.role}</p>
            </div>

            <div className="flex items-center justify-between mt-4 border-t border-white/5 pt-3">
              <span className="text-[10px] text-light-lavender/60 font-mono">
                THINKING: {agent.thinkingLevel}
              </span>
              <button
                onClick={() => toggleAgent(agent.id)}
                className={`text-xs font-bold py-1 px-3.5 rounded-lg cursor-pointer transition-all ${
                  agent.active
                    ? "bg-red-500/10 text-red-400 hover:bg-red-500/20"
                    : "bg-brand-purple text-white hover:bg-brand-purple/95"
                }`}
              >
                {agent.active ? "Disable" : "Enable"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Logger shell */}
      <div className="bg-base-dark border border-white/5 rounded-2xl overflow-hidden shadow-inner flex flex-col">
        <div className="px-4 py-2 bg-[#151030]/80 border-b border-white/5 flex items-center justify-between">
          <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Live Operation Logs
          </span>
          <button
            onClick={() => setLogs([])}
            className="text-[10px] font-bold text-light-lavender hover:text-white transition-all cursor-pointer"
          >
            Clear Terminal
          </button>
        </div>

        <div
          ref={logBoxRef}
          className="h-[150px] overflow-y-auto p-4 font-mono text-xs text-green-400 space-y-1 bg-[#090325]"
        >
          {logs.map((log, index) => (
            <div key={`log-${index}`} className="leading-relaxed">
              {log}
            </div>
          ))}
          {logs.length === 0 && (
            <span className="text-light-lavender/20 italic">No logs recorded.</span>
          )}
        </div>
      </div>
    </div>
  );
}
