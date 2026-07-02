import { motion } from "motion/react";
import { Briefcase, Brain, Code, Star } from "lucide-react";
import { experiences } from "../data";
import { Experience as ExperienceType } from "../types";

interface CardProps {
  experience: ExperienceType;
  index: number;
  key?: string;
}

function ExperienceCard({ experience, index }: CardProps) {
  // Dynamically select an icon
  const getIcon = (company: string) => {
    switch (company.toLowerCase()) {
      case "nexaspace":
        return <Briefcase className="text-cyan-400" size={20} />;
      case "mindsphere":
        return <Brain className="text-brand-purple" size={20} />;
      default:
        return <Code className="text-purple-400" size={20} />;
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-stretch gap-6 md:gap-12 relative">
      {/* Node Bullet and Timeline Line Spacer */}
      <div className="flex flex-col items-center z-10">
        <div className="w-12 h-12 rounded-full bg-[#1d1836] border-2 border-brand-purple/40 flex items-center justify-center shadow-[0_0_15px_rgba(145,94,255,0.3)] hover:scale-110 transition-transform">
          {getIcon(experience.companyName)}
        </div>
        {/* Dynamic spacer line to run downwards */}
        <div className="w-1 flex-grow bg-gradient-to-b from-brand-purple/40 to-[#1d1836]/10 min-h-[50px]" />
      </div>

      {/* Experience Details Card Container */}
      <motion.div
        initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="flex-1 bg-[#1d1836] border border-white/5 rounded-[20px] p-6 md:p-8 shadow-[0_35px_120px_-15px_rgba(5,8,22,0.9)] hover:border-brand-purple/20 transition-all relative glass-glow"
      >
        {/* Floating Date Badge on Desktop */}
        <div className="text-cyan-400 font-bold text-sm tracking-wider mb-2 md:absolute md:top-8 md:right-8">
          {experience.date}
        </div>

        {/* Header Titles */}
        <div className="mb-4">
          <h3 className="text-white text-xl md:text-2xl font-black tracking-tight leading-tight">
            {experience.title}
          </h3>
          <span className="text-light-lavender font-bold text-sm tracking-wide uppercase inline-block mt-1">
            {experience.companyName}
          </span>
        </div>

        {/* Work Achievements Bullet Points */}
        <ul className="list-none space-y-3 mt-5">
          {experience.points.map((point, idx) => (
            <li
              key={`point-${idx}`}
              className="text-light-lavender text-[14px] md:text-[15px] leading-[22px] pl-5 relative before:content-[''] before:absolute before:left-0 before:top-2.5 before:w-1.5 before:h-1.5 before:bg-brand-purple before:rounded-full before:shadow-[0_0_8px_#915eff]"
            >
              {point}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="bg-[#050816] py-24 relative overflow-hidden z-10">
      <div className="absolute inset-0 bg-radial-gradient from-brand-purple/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Intro Section Titles */}
        <div className="text-left mb-16">
          <span className="text-[14px] font-semibold text-light-lavender uppercase tracking-widest block mb-2">
            What I have done so far
          </span>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] leading-tight">
            Work Experience<span className="text-brand-purple">.</span>
          </h2>
        </div>

        {/* Timeline main container */}
        <div className="flex flex-col gap-10 md:gap-14 relative mt-12 pl-4 md:pl-0">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={experience.id}
              experience={experience}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
