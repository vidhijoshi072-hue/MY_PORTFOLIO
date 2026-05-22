import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, ArrowDown } from 'lucide-react';

const roles = ["Frontend Developer", "React Specialist", "UI/UX Enthusiast"];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  // Typewriter Effect
  useEffect(() => {
    let timer;
    const currentFullText = roles[roleIdx];
    const typingSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && displayedText === currentFullText) {
      timer = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayedText === "") {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setRoleIdx((prev) => (prev + 1) % roles.length);
      }, 150);
    } else {
      timer = setTimeout(() => {
        setDisplayedText(
          isDeleting
            ? currentFullText.substring(0, displayedText.length - 1)
            : currentFullText.substring(0, displayedText.length + 1)
        );
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIdx]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-grid-pattern">
      
      {/* Floating Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -60, 30, 0],
            scale: [1, 1.15, 0.9, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[10%] left-[10%] w-[350px] h-[350px] bg-neon-purple/15 rounded-full filter blur-[80px]"
        />
        <motion.div
          animate={{
            x: [0, -30, 40, 0],
            y: [0, 50, -40, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[20%] right-[10%] w-[300px] h-[300px] bg-neon-teal/15 rounded-full filter blur-[80px]"
        />
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex flex-col md:flex-row items-center justify-between relative z-10 gap-12 md:gap-6">
        
        {/* Profile Info Side */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 space-y-6 text-center md:text-left order-2 md:order-1"
        >
          <div className="space-y-2">
            {/* Greeting */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="text-neon-teal font-semibold tracking-wider text-sm md:text-base uppercase flex items-center justify-center md:justify-start gap-2"
            >
              <span className="inline-block w-2 h-2 bg-neon-teal rounded-full animate-ping" />
              Hello, I'm
            </motion.p>
            
            {/* Giant Title */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-5xl md:text-7xl font-extrabold font-display leading-tight"
            >
              <span className="bg-gradient-to-r from-slate-100 via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Vidhi Joshi
              </span>
            </motion.h1>

            {/* Typewritten Role */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-xl md:text-3xl font-medium text-slate-300 font-mono h-[40px] flex items-center justify-center md:justify-start"
            >
              <span className="text-neon-purple">&lt;</span>
              <span className="bg-gradient-to-r from-neon-purple to-neon-pink bg-clip-text text-transparent font-semibold">
                {displayedText}
              </span>
              <span className="text-neon-purple">&gt;</span>
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.7, repeat: Infinity, ease: "steps(2)" }}
                className="inline-block w-1.5 h-6 bg-neon-purple ml-1"
              />
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-slate-400 max-w-lg leading-relaxed text-sm md:text-base"
          >
            A creative Frontend Developer dedicated to shaping modern, premium, and highly responsive user interfaces. I build products that compile gorgeous visuals with lightning-fast code performance.
          </motion.p>

          {/* Call To Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4"
          >
            <a
              href="#projects-section"
              className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold rounded-full bg-gradient-to-r from-neon-purple to-neon-indigo text-slate-100 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.55)] hover:scale-105 transition-all duration-300 text-center cursor-none"
            >
              View Projects
            </a>
            <a
              href="/assets/resume-example.pdf"
              download
              className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold rounded-full border border-space-border bg-space-card hover:bg-slate-800 hover:border-slate-700 text-slate-300 hover:text-slate-100 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 cursor-none"
            >
              <FileText size={16} /> Download CV
            </a>
          </motion.div>

          {/* Socials Media Channels */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex items-center justify-center md:justify-start gap-4 pt-4"
          >
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full border border-space-border bg-space-card hover:bg-neon-purple/10 hover:border-neon-purple/50 text-slate-400 hover:text-slate-100 hover:shadow-[0_0_15px_rgba(139,92,246,0.2)] transition-all duration-300 cursor-none flex items-center justify-center"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full border border-space-border bg-space-card hover:bg-neon-teal/10 hover:border-neon-teal/50 text-slate-400 hover:text-slate-100 hover:shadow-[0_0_15px_rgba(20,184,166,0.2)] transition-all duration-300 cursor-none flex items-center justify-center"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577v-2.234c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.82 1.102.82 2.222v3.293c0 .319.22.694.825.576C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
              </svg>
            </a>
            <a
              href="mailto:vidhijoshi072@gmail.com"
              className="p-3 rounded-full border border-space-border bg-space-card hover:bg-neon-pink/10 hover:border-neon-pink/50 text-slate-400 hover:text-slate-100 hover:shadow-[0_0_15px_rgba(236,72,153,0.2)] transition-all duration-300 cursor-none"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </motion.div>

        {/* Profile Avatar Side */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 flex justify-center order-1 md:order-2"
        >
          <div className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] group">
            {/* Spinning Neon Glowing Halo 1 */}
            <div className="absolute inset-0 bg-gradient-to-tr from-neon-purple via-neon-pink to-neon-teal rounded-full blur-xl opacity-40 animate-pulse group-hover:opacity-75 transition-opacity duration-500" />
            
            {/* Rotating Outer Ring */}
            <div className="absolute -inset-2 bg-gradient-to-r from-neon-purple via-neon-pink to-neon-teal rounded-full animate-spin-slow opacity-90 group-hover:scale-105 transition-transform duration-500" />
            
            {/* Inner Dark Mask */}
            <div className="absolute inset-[3px] bg-[#030014] rounded-full z-10" />

            {/* Profile Avatar Image */}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="absolute inset-[8px] rounded-full overflow-hidden z-20 bg-[#0c0a21]"
            >
              <img
                src="/assets/WhatsApp Image 2025-08-29 at 15.16.38_7201d906.jpg"
                alt="Vidhi Joshi"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="eager"
              />
            </motion.div>
          </div>
        </motion.div>

      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-70 hover:opacity-100 transition-opacity z-10">
        <a href="#about-section" className="text-slate-400 hover:text-slate-200 text-xs font-mono tracking-widest uppercase flex flex-col items-center gap-2 cursor-none">
          Explore
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={14} className="text-neon-teal" />
          </motion.div>
        </a>
      </div>
      
    </section>
  );
}
