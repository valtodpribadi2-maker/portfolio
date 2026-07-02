import { motion } from "motion/react";
import Canvas3DBackground from "./Canvas3DBackground";

export default function Hero() {
  const handleScrollToAbout = () => {
    const element = document.getElementById("about");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative w-full h-screen mx-auto overflow-hidden bg-deep-navy flex flex-col justify-center"
    >
      {/* 3D Interactive Canvas Background */}
      <Canvas3DBackground />

      {/* Decorative Radial Lighting Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-purple/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-400/5 blur-[120px] pointer-events-none" />

      {/* Content wrapper with spacing matching design system */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative flex flex-row items-start gap-5 md:gap-8 z-10">
        {/* Signature Pin & Vertical Gradient Line (John Doe 3D Portfolio signature style) */}
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-brand-purple shadow-[0_0_15px_#915eff]" />
          <div className="w-1 sm:h-80 h-40 bg-gradient-to-b from-brand-purple to-transparent" />
        </div>

        {/* Text Container */}
        <div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-black text-white lg:text-[80px] sm:text-[60px] xs:text-[50px] text-[40px] lg:leading-[98px] mt-2 leading-tight"
          >
            Hi, I am <span className="text-brand-purple bg-clip-text">Valto</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-light-lavender font-medium lg:text-[22px] sm:text-[18px] xs:text-[16px] text-[15px] lg:leading-[35px] mt-4 max-w-2xl"
          >
            I develop immersive <span className="text-white font-bold">3D Web Interfaces</span>,
            fluid canvas animations, and secure <span className="text-cyan-400 font-bold">Generative AI</span> backend systems.
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 mt-8"
          >
            <button
              onClick={() => {
                const element = document.getElementById("projects");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-brand-purple text-white px-8 py-3.5 rounded-xl font-bold hover:bg-brand-purple/90 transition-all shadow-[0_4px_20px_rgba(145,94,255,0.3)] hover:scale-[1.03] cursor-pointer"
            >
              View My Work
            </button>
            <button
              onClick={() => {
                const element = document.getElementById("contact");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="border border-brand-purple/60 text-white px-8 py-3.5 rounded-xl font-bold hover:bg-brand-purple/10 transition-all hover:scale-[1.03] cursor-pointer"
            >
              Ask AI Assistant
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bounce Indicator at bottom center */}
      <div className="absolute xs:bottom-10 bottom-5 w-full flex justify-center items-center z-10 pointer-events-none">
        <button
          onClick={handleScrollToAbout}
          className="w-[35px] h-[64px] rounded-3xl border-4 border-light-lavender/40 flex justify-center items-start p-2 pointer-events-auto cursor-pointer group hover:border-brand-purple/60 transition-colors"
          aria-label="Scroll down"
        >
          <motion.div
            animate={{
              y: [0, 24, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              repeatType: "loop",
            }}
            className="w-3.5 h-3.5 rounded-full bg-light-lavender group-hover:bg-brand-purple transition-colors"
          />
        </button>
      </div>
    </section>
  );
}
