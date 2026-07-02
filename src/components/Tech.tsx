import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { techSkills } from "../data";
import { Code, Boxes, Database, Cpu, HelpCircle } from "lucide-react";

type CategoryKey = "frontend" | "creative" | "backend";

export default function Tech() {
  const [activeTab, setActiveTab] = useState<CategoryKey>("frontend");

  const categories = [
    { id: "frontend", label: "Frontend Core", icon: <Code size={18} /> },
    { id: "creative", label: "3D & Creative", icon: <Boxes size={18} /> },
    { id: "backend", label: "Backend & Intelligent", icon: <Database size={18} /> },
  ];

  const getActiveIcon = (category: string) => {
    switch (category) {
      case "frontend":
        return <Code className="text-purple-400" size={40} />;
      case "creative":
        return <Boxes className="text-cyan-400" size={40} />;
      case "backend":
        return <Cpu className="text-brand-purple" size={40} />;
      default:
        return <HelpCircle size={40} />;
    }
  };

  return (
    <section id="tech" className="relative max-w-7xl mx-auto px-6 md:px-12 py-24 z-10 overflow-hidden">
      {/* Visual lighting background */}
      <div className="absolute top-[40%] right-[-10%] w-[40%] h-[40%] rounded-full bg-cyan-400/5 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[45%] h-[45%] rounded-full bg-brand-purple/5 blur-[140px] pointer-events-none" />

      {/* Title block */}
      <div className="text-left mb-16">
        <span className="text-[14px] font-semibold text-light-lavender uppercase tracking-widest block mb-2">
          My technical expertise
        </span>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] leading-tight">
          Skills & Tech<span className="text-brand-purple">.</span>
        </h2>
      </div>

      {/* Interactive navigation tabs */}
      <div className="flex flex-wrap justify-start gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id as CategoryKey)}
            className={`flex items-center gap-2.5 px-6 py-3.5 rounded-xl font-bold tracking-wide transition-all border cursor-pointer ${
              activeTab === cat.id
                ? "bg-[#151030] text-white border-brand-purple shadow-[0_0_20px_rgba(145,94,255,0.2)]"
                : "bg-transparent text-light-lavender border-white/5 hover:border-white/20 hover:text-white"
            }`}
          >
            {cat.icon}
            {cat.label}
          </button>
        ))}
      </div>

      {/* Tabs active content panel */}
      <div className="bg-[#1d1836]/40 border border-white/5 rounded-[24px] p-8 md:p-12 shadow-[0_35px_120px_-15px_rgba(5,8,22,0.9)] backdrop-blur-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
          >
            {/* Left side description */}
            <div>
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-[#151030] rounded-xl shadow-lg border border-white/5">
                  {getActiveIcon(activeTab)}
                </div>
                <h3 className="text-white text-2xl font-black capitalize tracking-tight">
                  {activeTab === "frontend"
                    ? "Interactive Client Interfaces"
                    : activeTab === "creative"
                    ? "3D Spatial Renderings"
                    : "Intelligent APIs & Systems"}
                </h3>
              </div>

              <p className="text-light-lavender text-base leading-[26px] mb-8">
                {activeTab === "frontend"
                  ? "Designing and developing robust, accessible, and fast client-side platforms. Focused on declarative layouts, solid reactive states, and fluid animation structures."
                  : activeTab === "creative"
                  ? "Orchestrating mathematics-based visual effects on the web. Crafting projection algorithms, physics-driven particle meshes, and fluid vectors without compromising browser frame rates."
                  : "Architecting backend engines that prioritize secret-key safety and API load limits. Deeply knowledgeable in proxy patterns and integrating Gemini-powered cognitive workflows."}
              </p>

              <div className="flex flex-wrap gap-3">
                {techSkills[activeTab].map((skill) => (
                  <span
                    key={skill.name}
                    className="bg-[#151030] border border-white/5 text-brand-purple hover:text-cyan-400 hover:border-cyan-400/40 text-xs font-semibold uppercase tracking-wider py-2 px-4 rounded-full transition-all duration-300 shadow-[0_4px_10px_rgba(0,0,0,0.3)] cursor-default"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Right side circular/bar trackers */}
            <div className="space-y-6">
              {techSkills[activeTab].map((skill, index) => {
                const circumference = 2 * Math.PI * 40;
                const offset = circumference - (skill.level / 100) * circumference;

                return (
                  <div
                    key={skill.name}
                    className="bg-[#151030]/80 border border-white/5 p-5 rounded-2xl flex items-center justify-between gap-6 hover:border-brand-purple/30 transition-all duration-300"
                  >
                    {/* Progress details */}
                    <div className="flex-1">
                      <span className="text-white font-bold text-lg block mb-1">
                        {skill.name}
                      </span>
                      <div className="w-full bg-[#1d1836] h-2 rounded-full overflow-hidden border border-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className={`h-full rounded-full ${
                            activeTab === "creative"
                              ? "bg-gradient-to-r from-cyan-500 to-cyan-300"
                              : "bg-gradient-to-r from-brand-purple to-pink-500"
                          }`}
                        />
                      </div>
                    </div>

                    {/* Progress Circle visual */}
                    <div className="relative w-20 h-20 flex items-center justify-center">
                      <svg className="w-full h-full transform -rotate-90">
                        {/* Background ring */}
                        <circle
                          cx="40"
                          cy="40"
                          r="32"
                          className="stroke-deep-navy fill-none"
                          strokeWidth="6"
                        />
                        {/* Active ring */}
                        <motion.circle
                          cx="40"
                          cy="40"
                          r="32"
                          className={`fill-none ${
                            activeTab === "creative" ? "stroke-cyan-400" : "stroke-brand-purple"
                          }`}
                          strokeWidth="6"
                          strokeDasharray={2 * Math.PI * 32}
                          initial={{ strokeDashoffset: 2 * Math.PI * 32 }}
                          whileInView={{
                            strokeDashoffset:
                              2 * Math.PI * 32 - (skill.level / 100) * (2 * Math.PI * 32),
                          }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: index * 0.1 }}
                          strokeLinecap="round"
                        />
                      </svg>
                      <span className="absolute font-bold text-sm text-white">
                        {skill.level}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
