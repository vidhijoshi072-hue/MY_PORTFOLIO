import { useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const categories = ["All", "React", "JavaScript", "HTML/CSS"];

const projectsData = [
  {
    id: 1,
    title: "Space-Tech Analytical Dashboard",
    category: "React",
    description: "A highly-responsive cosmic dashboard application showcasing smooth animations, analytical metrics, data filters, and high-performance charts.",
    image: "/assets/project-1.png",
    tech: ["React.js", "Tailwind CSS", "Framer Motion", "Recharts"],
    github: "https://github.com",
    live: "https://google.com"
  },
  {
    id: 2,
    title: "Premium E-Commerce Interface",
    category: "JavaScript",
    description: "An elegant interactive e-commerce platform built with strict modular JavaScript, glassmorphism overlays, custom carts, and smooth item filters.",
    image: "/assets/project-2.png",
    tech: ["Vanilla JS", "HTML5", "SASS", "PostCSS"],
    github: "https://github.com",
    live: "https://google.com"
  },
  {
    id: 3,
    title: "Futuristic Space Portfolio Showcase",
    category: "HTML/CSS",
    description: "A gorgeous custom portfolio layout designed with micro-interactions, hardware-accelerated animations, multi-breakpoint configurations, and SEO protocols.",
    image: "/assets/project-3.png",
    tech: ["HTML5", "CSS3", "SASS", "JavaScript"],
    github: "https://github.com",
    live: "https://google.com"
  }
];

// High-fidelity 3D Tilt Card Wrapper Component
function ProjectCard({ project }) {
  const cardRef = useRef(null);

  // Mouse tilt tracking values
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Degree conversions
  const rotateX = useTransform(y, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-10, 10]);

  // Spring animations for extreme smoothness
  const rotateXSpring = useSpring(rotateX, { stiffness: 220, damping: 25 });
  const rotateYSpring = useSpring(rotateY, { stiffness: 220, damping: 25 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Normalize coordinates from -0.5 to 0.5
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;

    x.set(mouseX / width);
    y.set(mouseY / height);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: rotateXSpring,
        rotateY: rotateYSpring,
        transformStyle: 'preserve-3d',
      }}
      className="glass-card flex flex-col h-full rounded-2xl overflow-hidden group select-none relative cursor-none"
    >
      {/* Visual Accent Glow Overlay */}
      <div 
        style={{ transform: 'translateZ(10px)' }}
        className="absolute inset-0 bg-gradient-to-tr from-neon-purple/5 to-neon-teal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none" 
      />

      {/* Image Panel */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-space-border/50 z-10">
        {/* Soft dark mask */}
        <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/0 transition-colors duration-500 z-10" />
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-750 ease-out"
          loading="lazy"
        />
        
        {/* Category Floating Tag */}
        <span 
          style={{ transform: 'translateZ(30px)' }}
          className="absolute top-4 right-4 z-20 text-[10px] uppercase font-mono font-bold tracking-widest px-2.5 py-1 bg-[#030014]/90 border border-space-border/60 rounded-full text-neon-teal"
        >
          {project.category}
        </span>
      </div>

      {/* Details Panel */}
      <div 
        style={{ transform: 'translateZ(20px)' }}
        className="p-6 flex flex-col flex-1 z-10 space-y-4"
      >
        <div className="space-y-2">
          <h3 className="text-lg font-bold text-slate-100 group-hover:text-neon-purple transition-colors duration-300 font-display">
            {project.title}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            {project.description}
          </p>
        </div>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tech.map((tag) => (
            <span
              key={tag}
              className="text-[9px] font-mono px-2 py-0.5 rounded bg-slate-900 border border-space-border/40 text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Footer CTAs */}
        <div className="flex items-center gap-3 pt-4 mt-auto border-t border-space-border/20">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-2 px-3 text-xs font-semibold rounded-lg border border-space-border bg-slate-900/60 text-slate-300 hover:text-slate-100 hover:border-slate-700 flex items-center justify-center gap-1.5 transition-colors duration-300 cursor-none"
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577v-2.234c-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.43.372.82 1.102.82 2.222v3.293c0 .319.22.694.825.576C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
            </svg> Source
          </a>
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="flex-1 py-2 px-3 text-xs font-semibold rounded-lg bg-gradient-to-r from-neon-purple to-neon-indigo text-slate-100 hover:shadow-[0_0_12px_rgba(139,92,246,0.35)] flex items-center justify-center gap-1.5 transition-all duration-300 cursor-none"
          >
            <ExternalLink size={13} /> Demo
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects = projectsData.filter(
    (project) => activeTab === "All" || project.category === activeTab
  );

  return (
    <section id="projects-section" className="py-24 relative overflow-hidden bg-[#030014]/50">
      
      {/* Background radial highlight */}
      <div className="absolute bottom-[10%] right-[-10%] w-[350px] h-[350px] bg-neon-purple/8 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Title */}
        <div className="text-center space-y-2 mb-12">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-neon-teal font-mono text-xs uppercase tracking-widest"
          >
            Browse My Recent
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold font-display"
          >
            Projects
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-16 h-[2px] bg-gradient-to-r from-neon-purple to-neon-teal mx-auto mt-4"
          />
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative px-5 py-2 text-xs font-semibold rounded-full tracking-wider transition-all duration-300 cursor-none ${
                activeTab === tab 
                  ? 'text-slate-100 bg-[#161233] border border-neon-purple/45 shadow-[0_0_12px_rgba(139,92,246,0.25)]' 
                  : 'text-slate-400 border border-space-border/60 hover:text-slate-200'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Filtered Grid Canvas */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45 }}
                className="h-full"
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
