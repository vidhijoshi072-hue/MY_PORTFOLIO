import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#030014]/90 border-t border-space-border/50 py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Site Map Navigation Links */}
        <ul className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <li>
            <a href="#about-section" className="hover:text-neon-purple transition-colors cursor-none">About</a>
          </li>
          <li>
            <a href="#experience-section" className="hover:text-neon-teal transition-colors cursor-none">Experience</a>
          </li>
          <li>
            <a href="#projects-section" className="hover:text-neon-pink transition-colors cursor-none">Projects</a>
          </li>
          <li>
            <a href="#contact-section" className="hover:text-neon-purple transition-colors cursor-none">Contact</a>
          </li>
        </ul>

        {/* Copyright Tag */}
        <div className="text-center sm:text-right">
          <p className="text-xs text-slate-500 font-mono">
            Copyright &copy; {new Date().getFullYear()} Vidhi Joshi. All Rights Reserved.
          </p>
        </div>

      </div>

      {/* Floating Back to Top Button */}
      <button
        onClick={handleScrollToTop}
        className="absolute right-6 sm:right-12 bottom-6 sm:bottom-1/2 sm:translate-y-1/2 p-2.5 rounded-full border border-space-border bg-slate-900 text-slate-400 hover:text-slate-100 hover:border-neon-teal/50 hover:shadow-[0_0_12px_rgba(20,184,166,0.25)] transition-all cursor-none"
        title="Scroll back to top"
      >
        <ArrowUp size={15} />
      </button>

    </footer>
  );
}
