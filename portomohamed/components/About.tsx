
import React from 'react';
import { motion } from 'framer-motion';
import { User, Cpu, Sparkles, Database, Star } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    { icon: <Cpu className="w-6 h-6" />, title: "The Architect", text: "Flutter & MIS Master" },
    { icon: <Star className="w-6 h-6" />, title: "The Artisan", text: "Premium UI/UX Logic" },
    { icon: <Database className="w-6 h-6" />, title: "The Engine", text: "Firebase Scaleability" },
  ];

  return (
    <div className="py-32 max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, type: "spring" }}
          className="relative"
        >
          <div className="aspect-square bg-slate-900 rounded-[3rem] overflow-hidden shadow-[0_0_50px_rgba(0,242,255,0.2)] relative group">
            <img 
              src="https://picsum.photos/1000/1000?random=10" 
              alt="Profile" 
              className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000"
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-transparent opacity-50"></div>
          </div>
          {/* Decorative Rings */}
          <div className="absolute -inset-6 border-2 border-cyan-500/20 rounded-[3.5rem] -z-10 animate-pulse"></div>
          <div className="absolute -inset-12 border border-magenta-500/10 rounded-[4rem] -z-20 animate-spin-slow" style={{ animation: 'spin 20s linear infinite' }}></div>
        </motion.div>

        <div className="space-y-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-3 px-6 py-2 glass rounded-full text-cyan-400 font-black text-xs uppercase tracking-widest"
          >
            <User className="w-4 h-4" /> Professional Odyssey
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.9]"
          >
            CRAFTING THE <br />
            <span className="gradient-text">FUTURE</span> OF MOBILE
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="space-y-6 text-slate-400 text-xl font-light leading-relaxed"
          >
            <p>
              I don't just build apps; I engineer digital ecosystems. With a foundation in <span className="text-white font-bold">Management Information Systems</span>, I bridge the critical gap between complex business logic and intuitive user delight.
            </p>
            <p>
              My philosophy is simple: <span className="text-cyan-400 italic font-medium underline underline-offset-8">Code should be as beautiful as it is functional.</span> Every pixel and every line of Dart is optimized for the next generation of users.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6 pt-6">
            {highlights.map((h, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                whileHover={{ scale: 1.05 }}
                className="p-6 glass rounded-[2rem] border border-white/5"
              >
                <div className="text-cyan-400 mb-4 neon-glow-cyan">{h.icon}</div>
                <h4 className="font-black text-white text-sm mb-1 uppercase tracking-tight">{h.title}</h4>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{h.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
