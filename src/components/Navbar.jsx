import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const navItems = [
  { name: 'About', href: '#about-section' },
  { name: 'Experience', href: '#experience-section' },
  { name: 'Projects', href: '#projects-section' },
  { name: 'Contact', href: '#contact-section' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('about-section');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Change navbar styling when scrolling
      setScrolled(window.scrollY > 20);

      // Top scroll progress indicator
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress(window.scrollY / totalScroll);
      }

      // Track active viewport section
      const sections = ['about-section', 'skills-section', 'experience-section', 'projects-section', 'contact-section'];
      const current = sections.find((id) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          // Find section occupying the middle of the viewport
          return rect.top <= 160 && rect.bottom >= 160;
        }
        return false;
      });
      if (current) {
        if (current === 'skills-section') {
          setActiveSection('experience-section');
        } else {
          setActiveSection(current);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    // Initial call to set state correctly
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar at very top */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-[9997] pointer-events-none">
        <motion.div
          className="h-full bg-gradient-to-r from-neon-purple via-neon-pink to-neon-teal origin-left"
          style={{ scaleX: scrollProgress }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-[9990] transition-all duration-300 ${
          scrolled
            ? 'py-3.5 bg-space-bg/75 backdrop-blur-lg border-b border-space-border/50 shadow-2xl'
            : 'py-6 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Glowing Brand Logo */}
          <a href="#" className="flex items-center space-x-2 text-xl font-bold font-display tracking-tight">
            <span className="bg-gradient-to-r from-neon-purple via-neon-pink to-neon-teal bg-clip-text text-transparent">
              Vidhi Joshi
            </span>
          </a>

          {/* Desktop Navigation Menu */}
          <nav className="hidden md:flex items-center space-x-8">
            <ul className="flex items-center space-x-8">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <li key={item.name}>
                    <a
                      href={item.href}
                      className={`relative text-sm font-medium tracking-wide transition-colors duration-300 py-1 ${
                        isActive ? 'text-slate-100' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {item.name}
                      {isActive && (
                        <motion.span
                          layoutId="activeNav"
                          className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neon-purple to-neon-teal rounded-full"
                          transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Premium Hire CTA */}
            <a
              href="#contact-section"
              className="px-4 py-2 text-xs font-semibold text-slate-200 rounded-full border border-neon-purple/30 bg-neon-purple/5 hover:bg-neon-purple/10 hover:border-neon-purple/60 hover:shadow-[0_0_15px_rgba(139,92,246,0.15)] transition-all duration-300 flex items-center gap-1.5 active:scale-95"
            >
              Hire Me <ArrowUpRight size={13} className="text-neon-purple" />
            </a>
          </nav>

          {/* Mobile Menu Icon Toggle */}
          <button
            className="md:hidden p-1.5 text-slate-400 hover:text-slate-200 focus:outline-none transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Dropdown Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="md:hidden bg-[#030014]/98 border-b border-space-border/60 overflow-hidden"
            >
              <nav className="max-w-7xl mx-auto px-6 py-6 flex flex-col space-y-6">
                <ul className="flex flex-col space-y-4">
                  {navItems.map((item, idx) => {
                    const isActive = activeSection === item.href.slice(1);
                    return (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.04 }}
                      >
                        <a
                          href={item.href}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`text-base font-semibold tracking-wide flex items-center space-x-2 ${
                            isActive ? 'text-neon-purple' : 'text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <span>{item.name}</span>
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>

                <motion.a
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.16 }}
                  href="#contact-section"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full text-center py-2.5 text-sm font-semibold text-slate-100 rounded-xl bg-gradient-to-r from-neon-purple to-neon-indigo shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                >
                  Hire Me
                </motion.a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
