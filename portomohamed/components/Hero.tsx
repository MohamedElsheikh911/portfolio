
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Download, Mail, ChevronDown } from 'lucide-react';

interface HeroProps {
  triggerInteraction: (type: 'flutter' | 'cyber' | 'thanks' | string) => void;
  isDarkMode: boolean;
  onDownloadCV: () => void;
}

const Hero: React.FC<HeroProps> = ({ triggerInteraction, isDarkMode, onDownloadCV }) => {
  const [typedText, setTypedText] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);
  const fullText = "THE FLUTTER VISIONARY";

  useEffect(() => {
    let i = 0;
    const typingSpeed = 100;
    const startDelay = 1000;

    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setTypedText(fullText.slice(0, i + 1));
        i++;
        if (i >= fullText.length) {
          clearInterval(interval);
          setIsTypingComplete(true);
        }
      }, typingSpeed);
      
      return () => clearInterval(interval);
    }, startDelay);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Orbs - Different behavior in Light vs Dark */}
      <motion.div 
        animate={{ 
          scale: isDarkMode ? [1, 1.2, 1] : [1, 1.1, 1], 
          opacity: isDarkMode ? [0.3, 0.5, 0.3] : [0.1, 0.15, 0.1], 
          x: [0, 50, 0] 
        }}
        transition={{ duration: 10, repeat: Infinity }}
        className={`glow-orb top-1/4 left-1/4 w-[500px] h-[500px] ${isDarkMode ? 'bg-cyan-500/10' : 'bg-blue-500/10'}`}
      />
      <motion.div 
        animate={{ 
          scale: isDarkMode ? [1, 1.3, 1] : [1, 1.1, 1], 
          opacity: isDarkMode ? [0.2, 0.4, 0.2] : [0.05, 0.1, 0.05], 
          x: [0, -40, 0] 
        }}
        transition={{ duration: 12, repeat: Infinity }}
        className={`glow-orb bottom-1/4 right-1/4 w-[600px] h-[600px] ${isDarkMode ? 'bg-purple-500/10' : 'bg-indigo-500/10'}`}
      />

      <div className="max-w-7xl mx-auto px-6 text-center z-10 pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="mb-12 flex justify-center"
        >
          <motion.div 
            whileHover={{ scale: 1.15, rotate: 8, boxShadow: isDarkMode ? "0 0 50px rgba(0, 242, 255, 0.6)" : "0 20px 40px rgba(0, 242, 255, 0.2)" }}
            onClick={() => triggerInteraction('flutter')}
            className="relative cursor-pointer group"
          >
            <div className={`absolute -inset-3 bg-gradient-to-r from-cyan-400 to-fuchsia-600 rounded-[2.5rem] blur-2xl transition duration-700 ${isDarkMode ? 'opacity-40 group-hover:opacity-100' : 'opacity-10 group-hover:opacity-30'}`}></div>
            <div className={`relative p-8 border rounded-[2.5rem] shadow-2xl transition-all duration-500 ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-100'}`}>
              <Smartphone className={`w-20 h-20 transition-all ${isDarkMode ? 'text-cyan-400 neon-glow-cyan' : 'text-blue-600'}`} />
            </div>
          </motion.div>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={`text-6xl md:text-[9.5rem] font-black mb-4 tracking-tighter leading-[0.85] uppercase transition-all duration-500 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
        >
          MOHAMED ASHRAF <br />
          <span className="gradient-text">EL SHEIKH</span>
        </motion.h1>
        
        <motion.div 
          className="text-3xl md:text-7xl font-black mb-14 tracking-tight uppercase h-[1.2em] flex items-center justify-center"
        >
          <span className={`inline-block rgb-visionary ${!isTypingComplete ? 'cursor-active' : ''}`}>
            {typedText}
          </span>
          {isTypingComplete && <span className="cursor-active"></span>}
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className={`max-w-3xl mx-auto text-xl md:text-3xl mb-16 leading-relaxed font-light px-4 transition-all duration-500 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}
        >
          Architecting high-performance digital ecosystems with precision Dart engineering. 
          Where enterprise logic meets cutting-edge visual storytelling.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8"
        >
          <motion.button 
            onClick={onDownloadCV}
            whileHover={{ scale: 1.05, boxShadow: isDarkMode ? "0 0 50px rgba(0, 242, 255, 0.6)" : "0 20px 40px rgba(37, 99, 235, 0.3)" }}
            whileTap={{ scale: 0.95 }}
            className={`px-14 py-7 font-black rounded-[2.5rem] transition-all flex items-center gap-4 text-2xl tracking-widest shadow-xl ${
              isDarkMode ? 'bg-cyan-500 text-slate-950' : 'bg-blue-600 text-white'
            }`}
          >
            <Download className="w-8 h-8" />
            GET THE CV
          </motion.button>
          
          <motion.a 
            href="mailto:medoelesheikh@gmail.com"
            whileHover={{ scale: 1.05, borderColor: isDarkMode ? '#00f2ff' : '#2563eb' }}
            whileTap={{ scale: 0.95 }}
            className={`px-14 py-7 border-2 font-black rounded-[2.5rem] transition-all flex items-center justify-center gap-4 text-2xl tracking-widest ${
              isDarkMode 
                ? 'border-slate-700 bg-transparent text-slate-400 hover:text-cyan-400 hover:shadow-[0_0_30px_rgba(0,242,255,0.2)]' 
                : 'border-slate-200 bg-white text-slate-600 hover:text-blue-600 hover:shadow-[0_10px_30px_rgba(0,0,0,0.05)]'
            }`}
          >
            <Mail className="w-8 h-8" />
            HIRE ME
          </motion.a>
        </motion.div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer"
      >
        <a href="#about" className={`transition-all ${isDarkMode ? 'text-cyan-400/50 hover:text-cyan-400' : 'text-blue-600/50 hover:text-blue-600'}`}>
          <ChevronDown size={48} />
        </a>
      </motion.div>
    </div>
  );
};

export default Hero;
