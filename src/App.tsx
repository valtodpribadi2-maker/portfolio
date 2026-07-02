import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Tech from "./components/Tech";
import Works from "./components/Works";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="relative z-0 bg-deep-navy min-h-screen text-white font-sans overflow-x-hidden antialiased selection:bg-brand-purple/30 selection:text-white">
      {/* Dynamic ambient star dots */}
      <div className="absolute inset-0 bg-[radial-gradient(#915eff0c_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-0" />

      {/* Primary Sticky Header */}
      <Navbar />

      {/* Main Sections scroll stack */}
      <main className="relative z-10">
        {/* Home / Hero Screen */}
        <Hero />

        {/* Services & Core Overview */}
        <About />

        {/* Chronological Timeline Experience */}
        <Experience />

        {/* Tech Skills circular dashboards */}
        <Tech />

        {/* Creative Projects with Sandbox Simulators */}
        <Works />

        {/* Contact Form & Gemini-powered Chat Panel */}
        <Contact />
      </main>

      {/* Polished footer copyright */}
      <Footer />
    </div>
  );
}

