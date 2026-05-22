import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const timelineData = [
  {
    id: 1,
    title: "Advanced React & Frameworks",
    subtitle: "Production Frontend Engineering",
    date: "2025 - Present",
    desc: "Integrating TypeScript, state management, Framer Motion springs, Tailwind CSS utility layers, and Vercel pipeline configurations. Crafting premium interactive layouts.",
    icon: <Briefcase size={16} />,
    color: "#8b5cf6"
  },
  {
    id: 2,
    title: "Practical Frontend Development",
    subtitle: "Hands-on Project Engineering",
    date: "2024",
    desc: "1 year of solid UI building. Structured responsive design systems, SASS configurations, modular JS utilities, cross-browser compatibility layers, and semantic structures.",
    icon: <Briefcase size={16} />,
    color: "#14b8a6"
  },
  {
    id: 3,
    title: "Technical Foundation & Core",
    subtitle: "2+ Years Engineering Education",
    date: "2023 - 2024",
    desc: "Comprehensive academic and practical study of programming logic (including custom C lexical analyzers), semantic HTML5, core CSS grid systems, and data flow structures.",
    icon: <GraduationCap size={16} />,
    color: "#ec4899"
  }
];

export default function Timeline() {
  return (
    <section id="experience-section" className="py-24 relative overflow-hidden bg-[#030014]/50 bg-grid-pattern">
      
      {/* Decorative Blur Blob */}
      <div className="absolute top-[40%] right-[-10%] w-[300px] h-[300px] bg-neon-purple/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-2 mb-20">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-neon-teal font-mono text-xs uppercase tracking-widest"
          >
            Milestones & Academics
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold font-display"
          >
            My Journey
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-16 h-[2px] bg-gradient-to-r from-neon-purple to-neon-teal mx-auto mt-4"
          />
        </div>

        {/* Timeline Grid Container */}
        <div className="relative max-w-4xl mx-auto">
          
          {/* Vertical Connecting Central Line */}
          <div className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] bg-gradient-to-b from-neon-purple via-neon-pink to-neon-teal opacity-25 -translate-x-1/2" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {timelineData.map((item, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={item.id}
                  className={`flex flex-col md:flex-row items-stretch relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Central Node Badge */}
                  <div className="absolute left-4 md:left-1/2 top-4 w-7 h-7 rounded-full bg-[#030014] border-2 -translate-x-1/2 z-20 flex items-center justify-center transition-all duration-300 shadow-[0_0_10px_rgba(255,255,255,0.05)]"
                    style={{ borderColor: item.color }}
                  >
                    <span style={{ color: item.color }} className="opacity-90">
                      {item.icon}
                    </span>
                  </div>

                  {/* Horizontal Connector Line (Desktop) */}
                  <div className="hidden md:block absolute top-[28px] w-8 h-[1px] bg-space-border/60 z-10"
                    style={{
                      left: isEven ? 'calc(50% - 32px)' : 'auto',
                      right: !isEven ? 'calc(50% - 32px)' : 'auto',
                    }}
                  />

                  {/* Spacer for structural symmetry (Desktop) */}
                  <div className="hidden md:block flex-1" />

                  {/* Content Glass Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40, y: 15 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex-1 pl-12 md:pl-0 md:px-8"
                  >
                    <motion.div 
                      whileHover={{ y: -4 }}
                      className="glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group border-space-border/60 hover:border-space-border cursor-none"
                    >
                      {/* Top Accent Strip */}
                      <div className="absolute top-0 left-0 right-0 h-[2px] transition-opacity duration-300 opacity-60"
                        style={{ background: `linear-gradient(90deg, ${item.color}, transparent)` }}
                      />

                      {/* Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                        <div>
                          <h3 className="text-base md:text-lg font-bold text-slate-100 font-display">
                            {item.title}
                          </h3>
                          <span className="text-xs text-slate-400 font-medium">
                            {item.subtitle}
                          </span>
                        </div>
                        
                        {/* Calendar Badge */}
                        <div className="flex items-center space-x-1.5 px-3 py-1 bg-slate-900/80 border border-space-border/40 rounded-full text-[10px] font-semibold font-mono text-slate-300 w-fit">
                          <Calendar size={11} className="text-neon-teal" />
                          <span>{item.date}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-xs md:text-sm text-slate-400 leading-relaxed text-justify">
                        {item.desc}
                      </p>
                    </motion.div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
