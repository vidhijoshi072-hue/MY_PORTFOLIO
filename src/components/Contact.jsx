import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Copy, Check, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);
  
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Trigger custom toast notification
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Copy Email Function
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("vidhijoshi072@gmail.com");
    setCopied(true);
    triggerToast("Email copied to clipboard successfully!");
    setTimeout(() => setCopied(false), 2000);
  };

  // Simple Form Submit handler
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      triggerToast("Please fill out all fields!");
      return;
    }
    
    setIsSubmitting(true);
    // Simulate server post
    setTimeout(() => {
      setIsSubmitting(false);
      triggerToast("Message sent! I will get back to you soon.");
      setFormData({ name: '', email: '', message: '' });
    }, 1200);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact-section" className="py-24 relative overflow-hidden bg-grid-pattern">
      
      {/* Decorative Blob */}
      <div className="absolute bottom-[10%] left-[-10%] w-[300px] h-[300px] bg-neon-pink/5 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-2 mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.8, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-neon-pink font-mono text-xs uppercase tracking-widest"
          >
            Get In Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold font-display"
          >
            Contact Me
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-16 h-[2px] bg-gradient-to-r from-neon-purple to-neon-teal mx-auto mt-4"
          />
        </div>

        {/* Form & Info Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-5xl mx-auto">
          
          {/* Info Side (Column: 5/12) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-slate-100 font-display">Let's build something epic!</h3>
              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                Whether you want to discuss a new frontend project, recruit me for an interesting role, or just say hello — feel free to drop a message! I'll do my best to get back to you as quickly as possible.
              </p>
            </div>

            {/* Premium Interactive Contact Quick Link Widgets */}
            <div className="space-y-4">
              
              {/* Email Copier Widget */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="glass-card p-4 rounded-xl flex items-center justify-between border-space-border/60 hover:border-neon-purple/40 group relative overflow-hidden"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 bg-neon-purple/10 text-neon-purple rounded-xl border border-neon-purple/20">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-slate-450 uppercase tracking-widest font-semibold">Email Me</p>
                    <a href="mailto:vidhijoshi072@gmail.com" className="text-xs md:text-sm font-semibold text-slate-200 hover:text-slate-100 transition-colors cursor-none">
                      vidhijoshi072@gmail.com
                    </a>
                  </div>
                </div>
                
                {/* Copy CTA */}
                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-slate-900 border border-space-border/60 hover:border-neon-purple/50 text-slate-400 hover:text-slate-200 transition-all cursor-none"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check size={14} className="text-neon-teal" /> : <Copy size={14} />}
                </button>
              </motion.div>

              {/* LinkedIn Quick Link Widget */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="glass-card p-4 rounded-xl flex items-center justify-between border-space-border/60 hover:border-neon-teal/40 group"
              >
                <div className="flex items-center space-x-3.5">
                  <div className="p-2.5 bg-neon-teal/10 text-neon-teal rounded-xl border border-neon-teal/20 flex items-center justify-center">
                    <svg className="w-[18px] h-[18px] fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-slate-450 uppercase tracking-widest font-semibold">Professional</p>
                    <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-xs md:text-sm font-semibold text-slate-200 hover:text-slate-100 cursor-none">
                      Connect on LinkedIn
                    </a>
                  </div>
                </div>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-900 border border-space-border/60 hover:border-neon-teal/50 text-slate-400 hover:text-slate-200 transition-all cursor-none flex items-center justify-center"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2500/svg">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </motion.div>

            </div>
          </motion.div>

          {/* Contact Form Side (Column: 7/12) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 rounded-3xl space-y-6 relative border-space-border/60">
              
              {/* Form Input fields */}
              <div className="space-y-4">
                
                {/* Name Input */}
                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="name" className="text-xs font-mono text-slate-400 uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-space-border focus:border-neon-purple/60 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:shadow-[0_0_12px_rgba(139,92,246,0.15)] transition-all cursor-none"
                    required
                  />
                </div>

                {/* Email Input */}
                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="email" className="text-xs font-mono text-slate-400 uppercase tracking-wider">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-space-border focus:border-neon-teal/60 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:shadow-[0_0_12px_rgba(20,184,166,0.15)] transition-all cursor-none"
                    required
                  />
                </div>

                {/* Message Input */}
                <div className="flex flex-col space-y-1.5">
                  <label htmlFor="message" className="text-xs font-mono text-slate-400 uppercase tracking-wider">Your Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your project, question, or timeline..."
                    rows="4"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/60 border border-space-border focus:border-neon-pink/60 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:shadow-[0_0_12px_rgba(236,72,153,0.15)] transition-all resize-none cursor-none"
                    required
                  />
                </div>

              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 font-semibold text-slate-100 rounded-xl bg-gradient-to-r from-neon-purple via-neon-pink to-neon-teal hover:shadow-[0_0_20px_rgba(139,92,246,0.35)] active:scale-98 disabled:opacity-70 transition-all flex items-center justify-center gap-2 cursor-none"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <Send size={15} /> Send Message
                  </>
                )}
              </button>

            </form>
          </motion.div>

        </div>

      </div>

      {/* Built-in High-End Frosted Glass Toast Notification */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            className="fixed bottom-6 right-6 z-[9999] max-w-sm w-full bg-slate-950/75 backdrop-blur-md border border-space-border/60 hover:border-purple-500/30 p-4 rounded-xl shadow-[0_8px_32px_0_rgba(0,0,0,0.4)] flex items-start space-x-3"
          >
            <div className="p-1.5 bg-neon-teal/10 text-neon-teal rounded-lg border border-neon-teal/20 mt-0.5">
              <CheckCircle size={16} />
            </div>
            <div className="flex-1">
              <p className="text-xs font-semibold text-slate-200">System Notification</p>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}
