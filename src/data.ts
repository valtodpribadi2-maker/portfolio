import { Service, Experience, Project } from "./types";

export const services: Service[] = [
  {
    id: "service-1",
    title: "Web Frontend Developer",
    iconName: "Monitor",
  },
  {
    id: "service-2",
    title: "3D Graphics Creator",
    iconName: "Boxes",
  },
  {
    id: "service-3",
    title: "Full-Stack Engineer",
    iconName: "Cpu",
  },
  {
    id: "service-4",
    title: "AI Integration specialist",
    iconName: "BrainCircuit",
  },
];

export const experiences: Experience[] = [
  {
    id: "exp-1",
    title: "3D Interactive Engineer",
    companyName: "NexaSpace",
    iconBg: "#383E56",
    date: "Jan 2024 - Present",
    points: [
      "Developing and maintaining immersive 3D-oriented web workspaces using HTML5 Canvas and advanced rendering pipelines.",
      "Optimizing complex UI layouts with framerate-friendly animation queues and low latency state loops.",
      "Collaborating with spatial designers to build interactive WebGL assets, particle networks, and physics engines.",
      "Implementing responsive viewport algorithms to scale 3D canvases seamlessly across mobile and high-density screens.",
    ],
  },
  {
    id: "exp-2",
    title: "Full Stack & AI Developer",
    companyName: "MindSphere",
    iconBg: "#1D1836",
    date: "Aug 2022 - Dec 2023",
    points: [
      "Integrated generative AI solutions utilizing the Gemini API to orchestrate responsive contextual agents.",
      "Architected clean Express and Node.js backend pipelines with comprehensive API routing, rate limits, and proxy setups.",
      "Built beautiful interactive dashboard charting widgets, tracking systems, and localized state persistence engines.",
      "Crafted responsive interface designs using modern Tailwind utility paradigms with comprehensive focus outlines.",
    ],
  },
  {
    id: "exp-3",
    title: "Creative Frontend Developer",
    companyName: "DigitalCraft",
    iconBg: "#383E56",
    date: "Jul 2020 - Jul 2022",
    points: [
      "Engineered high-fidelity landing pages featuring parallax scrolling, micro-interactions, and visual storytelling.",
      "Programmed customized interactive SVG vectors and custom animation blocks using standard requestAnimationFrame techniques.",
      "Improved mobile layout usability scores significantly through touch-target enhancement and rigorous viewport testing.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "project-1",
    name: "SpaceSync 3D Hub",
    description: "A futuristic real-time collaborative workspace featuring interactive 3D grids, user orbit manipulation, and sleek floating windows designed for high-density spatial collaboration.",
    tags: [
      { name: "react", color: "text-purple-400" },
      { name: "typescript", color: "text-blue-400" },
      { name: "tailwind", color: "text-cyan-400" },
      { name: "motion", color: "text-pink-400" },
    ],
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "project-2",
    name: "Neural Canvas Art",
    description: "An AI-augmented creative playground that converts detailed user natural language instructions into fully interactive, fluid, real-time procedural canvas animations and particle behaviors.",
    tags: [
      { name: "gemini-api", color: "text-yellow-400" },
      { name: "canvas2d", color: "text-green-400" },
      { name: "typescript", color: "text-blue-400" },
      { name: "express", color: "text-purple-400" },
    ],
    imageUrl: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "project-3",
    name: "Velocity Particle Engine",
    description: "A custom high-performance HTML5 canvas graphics model capable of drawing, moving, and connecting over 5,000 active particles at solid 60 FPS, responding dynamically to cursor position, clicks, and gravity pulls.",
    tags: [
      { name: "canvas", color: "text-teal-400" },
      { name: "physics", color: "text-orange-400" },
      { name: "math", color: "text-blue-400" },
      { name: "motion", color: "text-pink-400" },
    ],
    imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: "project-4",
    name: "Gemini Agent Orchestrator",
    description: "A complete autonomous control desk utilizing server-side Gemini streaming models to manage multiple virtual AI identities simultaneously, complete with state history, logs, and personality sliders.",
    tags: [
      { name: "gemini-3.5", color: "text-indigo-400" },
      { name: "express", color: "text-red-400" },
      { name: "node-js", color: "text-green-400" },
      { name: "typescript", color: "text-blue-400" },
    ],
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600&auto=format&fit=crop",
  },
];

export const techSkills = {
  frontend: [
    { name: "React", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Tailwind CSS", level: 95 },
    { name: "motion / Framer", level: 85 },
  ],
  creative: [
    { name: "HTML5 Canvas", level: 90 },
    { name: "3D Transforms", level: 85 },
    { name: "SVG / SMIL", level: 80 },
    { name: "WebGL Concepts", level: 75 },
  ],
  backend: [
    { name: "Node.js", level: 85 },
    { name: "Express.js", level: 90 },
    { name: "Gemini API", level: 90 },
    { name: "Python / AI", level: 80 },
  ],
};
