import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';

// Core UI elements
import CustomCursor from './components/CustomCursor';
import BackgroundParticles from './components/BackgroundParticles';
import FuturisticLoader from './components/FuturisticLoader';
import Navbar from './components/Navbar';

// Site sections
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Timeline from './components/Timeline';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {/* Custom Trailing Cursor Glow */}
      <CustomCursor />

      {/* Lightweight Canvas Particle Starfield Background */}
      <BackgroundParticles />

      {/* Futuristic Initial Boot Loader Screen */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <FuturisticLoader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Website Structure (reveals once loaded) */}
      {!isLoading && (
        <div className="relative min-h-screen text-slate-100 selection:bg-neon-purple/35 selection:text-white">
          {/* Header Frosted Navigation */}
          <Navbar />

          {/* Main Sections */}
          <main>
            <Hero />
            <About />
            <Skills />
            <Timeline />
            <Projects />
            <Contact />
          </main>

          {/* Footer Navigation Map */}
          <Footer />
        </div>
      )}
    </>
  );
}
