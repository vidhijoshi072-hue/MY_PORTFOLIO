import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  "Initializing workspace...",
  "Loading visual core and neon matrix...",
  "Structuring custom elements...",
  "Compiling design modules...",
  "Ready!"
];

export default function FuturisticLoader({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Prevent scrolling while loader is active
    document.body.classList.add('overflow-hidden');

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 18);

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) {
          return prev + 1;
        }
        clearInterval(stepInterval);
        return prev;
      });
    }, 350);

    return () => {
      clearInterval(progressInterval);
      clearInterval(stepInterval);
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timeout = setTimeout(() => {
        document.body.classList.remove('overflow-hidden');
        if (onComplete) onComplete();
      }, 500);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 bg-[#030014] z-[99999] flex flex-col items-center justify-center font-mono select-none px-4"
      exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="max-w-md w-full flex flex-col items-center space-y-8">
        {/* Animated Neon Circular Ring */}
        <div className="relative w-24 h-24 flex items-center justify-center">
          <div className="absolute inset-0 bg-neon-purple/10 rounded-full blur-xl animate-pulse" />
          
          <svg className="w-full h-full transform -rotate-90">
            {/* Base Ring */}
            <circle
              cx="48"
              cy="48"
              r="40"
              stroke="rgba(255, 255, 255, 0.03)"
              strokeWidth="3"
              fill="transparent"
            />
            {/* Glowing Active Ring */}
            <motion.circle
              cx="48"
              cy="48"
              r="40"
              stroke="url(#purpleGradient)"
              strokeWidth="4"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 40}
              strokeDashoffset={2 * Math.PI * 40 * (1 - progress / 100)}
              transition={{ ease: "easeInOut" }}
            />
            <defs>
              <linearGradient id="purpleGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.8" />
                <stop offset="50%" stopColor="#ec4899" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.8" />
              </linearGradient>
            </defs>
          </svg>
          
          <div className="absolute text-sm font-semibold text-slate-200 tracking-wider">
            {progress}%
          </div>
        </div>

        {/* Text Area */}
        <div className="text-center w-full min-h-[60px] space-y-2">
          <div className="text-neon-purple/70 text-xs tracking-wider uppercase font-semibold">
            System Boot Sequence
          </div>
          
          <AnimatePresence mode="wait">
            <motion.p
              key={currentStep}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.15 }}
              className="text-slate-300 text-sm tracking-wide flex items-center justify-center space-x-2"
            >
              <span className="text-neon-teal">&gt;</span>
              <span>{steps[currentStep]}</span>
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Custom Progress Bar */}
        <div className="w-56 h-[2px] bg-slate-800 rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-gradient-to-r from-neon-purple via-neon-pink to-neon-teal"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
