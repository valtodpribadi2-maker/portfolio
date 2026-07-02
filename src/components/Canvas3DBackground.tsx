import { useEffect, useRef } from "react";

interface Particle3D {
  x: number;
  y: number;
  z: number;
  baseX: number;
  baseY: number;
  baseZ: number;
  color: string;
  sizeMultiplier: number;
  type: "core" | "ring" | "satellite";
  orbitSpeed?: number;
  orbitRadius?: number;
  orbitAngle?: number;
}

export default function Canvas3DBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles: Particle3D[] = [];
    const sphereRadius = Math.min(width, height) * 0.32;

    // 1. Generate Core Sphere (Golden spiral)
    const coreCount = 100;
    for (let i = 0; i < coreCount; i++) {
      const theta = Math.acos(-1 + (2 * i) / coreCount);
      const phi = Math.sqrt(coreCount * Math.PI) * theta;

      const r = sphereRadius * 0.45; // smaller, dense core
      const x = r * Math.sin(theta) * Math.cos(phi);
      const y = r * Math.sin(theta) * Math.sin(phi);
      const z = r * Math.cos(theta);

      particles.push({
        x,
        y,
        z,
        baseX: x,
        baseY: y,
        baseZ: z,
        color: i % 2 === 0 ? "#915EFF" : "#00D9FF", // Purple and Cyan
        sizeMultiplier: Math.random() * 0.8 + 0.6,
        type: "core",
      });
    }

    // 2. Generate Saturn-like Orbiting Ring
    const ringCount = 80;
    const ringInner = sphereRadius * 0.75;
    const ringOuter = sphereRadius * 1.2;
    const ringTiltY = 0.3; // tilt angle for diagonal look

    for (let i = 0; i < ringCount; i++) {
      const angle = (i / ringCount) * Math.PI * 2;
      const r = ringInner + Math.random() * (ringOuter - ringInner);

      // Ring in X-Z plane, then tilted
      const rx = r * Math.cos(angle);
      const rz = r * Math.sin(angle);
      // Tilt around X-axis
      const ry = rz * Math.sin(ringTiltY);
      const finalZ = rz * Math.cos(ringTiltY);

      particles.push({
        x: rx,
        y: ry,
        z: finalZ,
        baseX: rx,
        baseY: ry,
        baseZ: finalZ,
        color: i % 3 === 0 ? "#ec4899" : i % 3 === 1 ? "#00D9FF" : "#915EFF", // Pink, Cyan, Purple
        sizeMultiplier: Math.random() * 0.5 + 0.3, // smaller stardust
        type: "ring",
      });
    }

    // 3. Dynamic Satellites (Moons)
    const satellites: Particle3D[] = [
      {
        x: 0,
        y: 0,
        z: 0,
        baseX: 0,
        baseY: 0,
        baseZ: 0,
        color: "#ffffff",
        sizeMultiplier: 2.2,
        type: "satellite",
        orbitSpeed: 0.015,
        orbitRadius: sphereRadius * 1.4,
        orbitAngle: 0,
      },
      {
        x: 0,
        y: 0,
        z: 0,
        baseX: 0,
        baseY: 0,
        baseZ: 0,
        color: "#f59e0b", // Amber glow
        sizeMultiplier: 1.8,
        type: "satellite",
        orbitSpeed: -0.01,
        orbitRadius: sphereRadius * 1.6,
        orbitAngle: Math.PI,
      },
    ];

    // Handle Resize
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = canvas.width = entry.contentRect.width || window.innerWidth;
        height = canvas.height = entry.contentRect.height || window.innerHeight;
      }
    });
    resizeObserver.observe(canvas.parentElement || document.body);

    // Orbit Drag Parameters (Supporting Laptops & Phones)
    let isDragging = false;
    let lastPointerX = 0;
    let lastPointerY = 0;

    // Cumulative rotation angles
    let rotX = 0.5;
    let rotY = 0.8;

    // Velocities with friction momentum
    let velX = 0.002; // constant drift
    let velY = 0.003; // constant drift
    const friction = 0.96; // momentum slowdown

    const handlePointerDown = (e: PointerEvent) => {
      // Ignore clicks on forms, inputs, buttons, chat components, or sliders
      const target = e.target as HTMLElement;
      if (
        target.closest("button") ||
        target.closest("a") ||
        target.closest("input") ||
        target.closest("textarea") ||
        target.closest("form") ||
        target.closest(".interactive-simulator") ||
        target.closest(".chat-panel")
      ) {
        return;
      }

      isDragging = true;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;

      const dx = e.clientX - lastPointerX;
      const dy = e.clientY - lastPointerY;

      // Add angular velocity based on drag distance
      velY += dx * 0.0008;
      velX += dy * 0.0008;

      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);

    const focalLength = 500;

    // Animation Loop
    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Apply drag momentum or automatic drift friction
      if (!isDragging) {
        // Slow down back to ambient drift speed
        velX = velX * friction + (0.001 - velX) * 0.02;
        velY = velY * friction + (0.002 - velY) * 0.02;
      } else {
        // Instant speed clamp while dragging
        velX = Math.max(-0.05, Math.min(0.05, velX));
        velY = Math.max(-0.05, Math.min(0.05, velY));
      }

      // Add current velocity to total angle rotation
      rotX += velX;
      rotY += velY;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Update Satellites orbiting positions dynamically
      satellites.forEach((sat) => {
        if (sat.orbitAngle !== undefined && sat.orbitRadius !== undefined && sat.orbitSpeed !== undefined) {
          sat.orbitAngle += sat.orbitSpeed;
          // Circle orbit around core in skewed diagonal plane
          sat.baseX = sat.orbitRadius * Math.cos(sat.orbitAngle);
          sat.baseZ = sat.orbitRadius * Math.sin(sat.orbitAngle);
          sat.baseY = sat.baseZ * 0.3; // tilted orbit
        }
      });

      // Combine all particles for rendering
      const allParticles = [...particles, ...satellites];
      const projected: { sx: number; sy: number; sz: number; color: string; zVal: number; type: string }[] = [];

      for (let i = 0; i < allParticles.length; i++) {
        const p = allParticles[i];

        // 1. Rotate around Y-axis
        const x1 = p.baseX * cosY - p.baseZ * sinY;
        const z1 = p.baseZ * cosY + p.baseX * sinY;

        // 2. Rotate around X-axis
        const y2 = p.baseY * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.baseY * sinX;

        // Perspective Projection
        const scale = focalLength / (focalLength + z2 + sphereRadius * 1.2);
        const screenX = width / 2 + x1 * scale;
        const screenY = height / 2 + y2 * scale;

        projected.push({
          sx: screenX,
          sy: screenY,
          sz: scale,
          color: p.color,
          zVal: z2,
          type: p.type,
        });
      }

      // Sort by depth (Z-buffer style)
      projected.sort((a, b) => b.zVal - a.zVal);

      // Draw mesh link lines for core and ring (creates beautiful network constellations)
      ctx.lineWidth = 0.4;
      for (let i = 0; i < projected.length; i++) {
        const p1 = projected[i];
        if (p1.type === "satellite") continue; // moons don't link

        // To keep performance high and smooth on mobile, limit links per frame
        const maxLinks = p1.type === "core" ? 50 : 25;
        let linksDrawn = 0;

        for (let j = i + 1; j < projected.length; j++) {
          if (linksDrawn >= maxLinks) break;

          const p2 = projected[j];
          if (p2.type === "satellite") continue;

          // Connect core to core and ring to ring mostly
          if (p1.type !== p2.type && Math.random() > 0.15) continue;

          const dx = p1.sx - p2.sx;
          const dy = p1.sy - p2.sy;
          const distSq = dx * dx + dy * dy;

          const maxDist = p1.type === "core" ? 9500 : 12000; // max distance squared

          if (distSq < maxDist) {
            const distance = Math.sqrt(distSq);
            const baseDist = p1.type === "core" ? 100 : 110;
            const opacity = (1 - distance / baseDist) * 0.14 * p1.sz;

            ctx.strokeStyle = p1.type === "core" ? `rgba(145, 94, 255, ${opacity})` : `rgba(0, 217, 255, ${opacity * 0.8})`;
            ctx.beginPath();
            ctx.moveTo(p1.sx, p1.sy);
            ctx.lineTo(p2.sx, p2.sy);
            ctx.stroke();
            linksDrawn++;
          }
        }
      }

      // Draw glowing particles
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        
        // Base radius scaled by perspective depth
        let radius = Math.max(0.6, p.sz * (p.type === "satellite" ? 10 : p.type === "core" ? 3.5 : 2));

        // Glow effects on closer, brighter nodes
        if (p.sz > 0.8) {
          ctx.shadowBlur = radius * (p.type === "satellite" ? 4 : 2);
          ctx.shadowColor = p.color;
        } else {
          ctx.shadowBlur = 0;
        }

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Reset shadows
      ctx.shadowBlur = 0;

      // Visual instruction overlay indicator (faded center-bottom text)
      ctx.fillStyle = "rgba(170, 166, 195, 0.15)";
      ctx.font = "10px monospace";
      ctx.textAlign = "center";
      ctx.fillText("DRAG BACKGROUND TO ORBIT 3D SYSTEM", width / 2, height - 30);

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="3d-particles-canvas"
      className="absolute inset-0 w-full h-full opacity-45 mix-blend-screen z-0"
    />
  );
}
