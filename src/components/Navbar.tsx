import { useState, useEffect } from "react";
import { Menu, X, Terminal, BrainCircuit } from "lucide-react";

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { id: "home", title: "Home" },
    { id: "about", title: "About" },
    { id: "experience", title: "Experience" },
    { id: "tech", title: "Skills" },
    { id: "projects", title: "Works" },
    { id: "contact", title: "Contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 50);

      // Simple intersection tracker
      const scrollPosition = scrollTop + 150;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToId = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-deep-navy/90 backdrop-blur-md shadow-lg border-b border-white/5 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <div
          onClick={() => scrollToId("home")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="p-2 bg-gradient-to-tr from-brand-purple to-cyan-400 rounded-lg text-white group-hover:scale-105 transition-transform">
            <BrainCircuit size={20} />
          </div>
          <span className="text-white font-extrabold text-xl tracking-tight">
            Valto<span className="text-brand-purple">.Pribadi</span>
          </span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => scrollToId(link.id)}
                className={`text-sm font-medium transition-colors cursor-pointer relative py-1 ${
                  activeSection === link.id
                    ? "text-brand-purple"
                    : "text-light-lavender hover:text-white"
                }`}
              >
                {link.title}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-purple rounded-full" />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white p-1 hover:text-brand-purple transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-base-dark/95 backdrop-blur-xl border-b border-white/10 shadow-2xl py-6 px-6 flex flex-col gap-4 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToId(link.id)}
              className={`text-left text-lg font-semibold py-2 px-3 rounded-lg transition-colors cursor-pointer ${
                activeSection === link.id
                  ? "bg-brand-purple/10 text-brand-purple"
                  : "text-light-lavender hover:bg-white/5 hover:text-white"
              }`}
            >
              {link.title}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
