import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-base-dark border-t border-white/5 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand signature */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="text-white font-black text-lg tracking-tight">
            Valto<span className="text-brand-purple">.Pribadi</span>
          </span>
          <p className="text-light-lavender text-xs mt-1 font-medium">
            3D Web Developer & Generative AI Solutions Engineer.
          </p>
        </div>

        {/* Social Link outs */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-xl bg-[#151030] border border-white/5 hover:border-brand-purple text-light-lavender hover:text-brand-purple hover:scale-105 transition-all flex items-center justify-center"
            aria-label="GitHub profile"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="w-10 h-10 rounded-xl bg-[#151030] border border-white/5 hover:border-brand-purple text-light-lavender hover:text-brand-purple hover:scale-105 transition-all flex items-center justify-center"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="mailto:valtodpribadi2@gmail.com"
            className="w-10 h-10 rounded-xl bg-[#151030] border border-white/5 hover:border-brand-purple text-light-lavender hover:text-brand-purple hover:scale-105 transition-all flex items-center justify-center"
            aria-label="Send direct email"
          >
            <Mail size={18} />
          </a>
        </div>

        {/* Right side: Copyright & Back-to-Top node */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right gap-3">
          <p className="text-light-lavender/50 text-xs font-mono">
            © {new Date().getFullYear()} Valto D. Pribadi. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-xs font-bold text-brand-purple hover:text-cyan-400 transition-colors cursor-pointer group"
          >
            Back to Top
            <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
