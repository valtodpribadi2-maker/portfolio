import { motion } from "motion/react";
import * as Lucide from "lucide-react";
import { services } from "../data";
import { Service } from "../types";

interface CardProps {
  index: number;
  service: Service;
  key?: string;
}

function ServiceCard({ service, index }: CardProps) {
  // Dynamically resolve the lucide icon
  const IconComponent = (Lucide as any)[service.iconName];

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay: index * 0.125 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="w-full xs:w-[250px]"
    >
      <div className="w-full p-[1px] rounded-[20px] bg-gradient-to-br from-brand-purple to-cyan-400 shadow-[0_35px_120px_-15px_rgba(33,30,53,1)]">
        <div className="bg-[#1d1836] rounded-[20px] py-10 px-8 min-h-[280px] flex flex-col justify-center items-center text-center group glass-glow border border-white/5">
          {/* Glowing Icon Wrapper */}
          <div className="w-16 h-16 rounded-full bg-[#151030] flex items-center justify-center text-brand-purple mb-6 group-hover:text-cyan-400 group-hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(145,94,255,0.2)]">
            {IconComponent ? <IconComponent size={32} /> : <Lucide.HelpCircle size={32} />}
          </div>

          <h3 className="text-white text-[19px] font-bold leading-[26px]">
            {service.title}
          </h3>
        </div>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative max-w-7xl mx-auto px-6 md:px-12 py-24 z-10"
    >
      {/* Intro headers */}
      <div className="text-left mb-16">
        <span className="text-[14px] font-semibold text-light-lavender uppercase tracking-widest block mb-2">
          Introduction
        </span>
        <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] leading-tight">
          Overview<span className="text-brand-purple">.</span>
        </h2>
      </div>

      {/* Description text with premium vertical spacing and column layout */}
      <motion.p
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-light-lavender text-[17px] leading-[30px] max-w-3xl mb-16"
      >
        I am a versatile software developer specializing in building beautiful, interactive 3D frontend visualizers and fast, production-ready full-stack applications. Equipped with deep knowledge in <strong>React, TypeScript, Express,</strong> and procedural canvas arithmetic, I love integrating complex <strong>Generative AI</strong> capabilities to create products that feel alive and highly responsive. Let's work together to make your ideas reality!
      </motion.p>

      {/* Grid containing services */}
      <div className="flex flex-wrap justify-center gap-10">
        {services.map((service, index) => (
          <ServiceCard key={service.id} service={service} index={index} />
        ))}
      </div>
    </section>
  );
}
