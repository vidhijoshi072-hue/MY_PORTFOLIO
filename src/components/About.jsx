import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="about-section" className="py-24 relative overflow-hidden bg-[#030014]/50">
      
      {/* Visual Accent Gradients */}
      <div className="absolute top-[30%] right-[-10%] w-[250px] h-[250px] bg-neon-purple/10 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-2 mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-neon-teal font-mono text-xs uppercase tracking-widest"
          >
            Get to Know More
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold font-display"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-16 h-[2px] bg-gradient-to-r from-neon-purple to-neon-teal mx-auto mt-4"
          />
        </div>

        {/* Content Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16"
        >
          
          {/* Image Canvas Panel */}
          <motion.div
            variants={itemVariants}
            className="flex-1 flex justify-center w-full max-w-[400px] lg:max-w-none"
          >
            <div className="relative w-full aspect-square max-w-[360px] group">
              {/* Outer Border Box */}
              <div className="absolute inset-0 border border-neon-teal/40 rounded-2xl -rotate-6 group-hover:rotate-0 transition-transform duration-500 z-0" />
              
              {/* Glowing Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-neon-purple to-neon-teal opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity duration-500 z-0" />

              {/* Main Image Frame */}
              <div className="absolute inset-0 bg-[#0e0a24]/90 border border-space-border/60 rounded-2xl overflow-hidden shadow-2xl z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500">
                <img
                  src="/assets/WhatsApp Image 2025-08-29 at 15.41.38_ab435d31.jpg"
                  alt="Vidhi Joshi Profile"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-750 ease-out"
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>

          {/* Bio & Metrics Content Panel */}
          <div className="flex-[1.2] space-y-8 w-full">
            
            {/* Info Cards Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Experience Card */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass-card p-6 flex flex-col items-center justify-center text-center space-y-3 cursor-none"
              >
                <div className="p-3 bg-neon-purple/10 text-neon-purple rounded-xl border border-neon-purple/20">
                  <Briefcase size={22} />
                </div>
                <h3 className="font-bold text-slate-200 text-lg">Experience</h3>
                <p className="text-2xl font-extrabold text-neon-teal">1 Year</p>
                <p className="text-xs text-slate-400">Frontend Development</p>
              </motion.div>

              {/* Education Card */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="glass-card p-6 flex flex-col items-center justify-center text-center space-y-3 cursor-none"
              >
                <div className="p-3 bg-neon-teal/10 text-neon-teal rounded-xl border border-neon-teal/20">
                  <GraduationCap size={22} />
                </div>
                <h3 className="font-bold text-slate-200 text-lg">Education</h3>
                <p className="text-2xl font-extrabold text-neon-purple">2+ Years</p>
                <p className="text-xs text-slate-400">Frontend & Technical Dev</p>
              </motion.div>

            </motion.div>

            {/* Biography Description */}
            <motion.div variants={itemVariants} className="space-y-4 text-slate-300 leading-relaxed text-sm md:text-base text-justify">
              <p>
                I am a highly motivated Frontend Developer based on creating immersive, pixel-perfect, and modern web applications. With 1 year of professional focus and over 2 years of formal education in frontend engineering, I thrive at the intersection of aesthetic design and clean architectures.
              </p>
              <p>
                My expertise spans the modern JavaScript ecosystem, including advanced frameworks like **React**, **TypeScript**, **SASS**, and utility libraries like **Tailwind CSS**. I am dedicated to delivering recruiter-friendly code structures that are fully optimized for responsiveness, performance accessibility, and SEO.
              </p>
            </motion.div>
          </div>

        </motion.div>

      </div>
    </section>
  );
}
