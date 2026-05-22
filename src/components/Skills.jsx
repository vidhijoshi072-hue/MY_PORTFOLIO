import { motion } from 'framer-motion';
import { Code, Cpu, CheckCircle2 } from 'lucide-react';

const coreSkills = [
  { name: 'HTML5', level: 'Experienced', percentage: 95 },
  { name: 'CSS3 / SASS', level: 'Experienced', percentage: 90 },
  { name: 'JavaScript (ES6+)', level: 'Experienced', percentage: 88 },
];

const advancedSkills = [
  { name: 'React.js', level: 'Experienced', percentage: 85 },
  { name: 'TypeScript', level: 'Intermediate', percentage: 75 },
  { name: 'Responsive UI Design', level: 'Experienced', percentage: 92 },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="skills-section" className="py-24 relative overflow-hidden bg-grid-pattern">
      
      {/* Decorative Blob */}
      <div className="absolute top-[20%] left-[-10%] w-[300px] h-[300px] bg-neon-teal/10 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Title */}
        <div className="text-center space-y-2 mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-neon-purple font-mono text-xs uppercase tracking-widest"
          >
            Explore My Technical
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold font-display"
          >
            Skills & Stack
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-16 h-[2px] bg-gradient-to-r from-neon-purple to-neon-teal mx-auto mt-4"
          />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        >
          
          {/* Card 1: Core Technologies */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-8 sm:p-10 rounded-3xl relative overflow-hidden group"
          >
            {/* Corner glowing line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neon-purple to-transparent opacity-50" />
            
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-2.5 bg-neon-purple/10 text-neon-purple rounded-xl border border-neon-purple/20">
                <Code size={20} />
              </div>
              <h3 className="text-xl font-bold text-slate-100 font-display">Core Technologies</h3>
            </div>

            <div className="space-y-6">
              {coreSkills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 size={15} className="text-neon-teal" />
                      <span className="font-semibold text-slate-200 text-sm md:text-base">{skill.name}</span>
                    </div>
                    <span className="text-xs font-mono text-neon-purple">{skill.level}</span>
                  </div>
                  
                  {/* Skill Progress Bar Container */}
                  <div className="w-full h-[6px] bg-slate-900 rounded-full overflow-hidden relative border border-space-border/20">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-neon-purple to-neon-pink rounded-full progress-glow"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: Libraries & Architectures */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-8 sm:p-10 rounded-3xl relative overflow-hidden group"
          >
            {/* Corner glowing line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neon-teal to-transparent opacity-50" />
            
            <div className="flex items-center space-x-3 mb-8">
              <div className="p-2.5 bg-neon-teal/10 text-neon-teal rounded-xl border border-neon-teal/20">
                <Cpu size={20} />
              </div>
              <h3 className="text-xl font-bold text-slate-100 font-display">Libraries & Frameworks</h3>
            </div>

            <div className="space-y-6">
              {advancedSkills.map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between items-end">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 size={15} className="text-neon-purple" />
                      <span className="font-semibold text-slate-200 text-sm md:text-base">{skill.name}</span>
                    </div>
                    <span className="text-xs font-mono text-neon-teal">{skill.level}</span>
                  </div>

                  {/* Skill Progress Bar Container */}
                  <div className="w-full h-[6px] bg-slate-900 rounded-full overflow-hidden relative border border-space-border/20">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                      className="h-full bg-gradient-to-r from-neon-teal to-neon-indigo rounded-full progress-glow"
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
