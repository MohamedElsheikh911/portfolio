
import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Info } from 'lucide-react';
import { SKILLS, CATEGORY_ICONS, TECH_EXPLANATIONS, CATEGORY_BRIEFS } from '../constants';

interface SkillsProps {
  triggerInteraction: (type: string) => void;
  isDarkMode: boolean;
}

const Skills: React.FC<SkillsProps> = ({ triggerInteraction, isDarkMode }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const item = {
    hidden: { y: 30, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="py-32 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className={`absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none transition-colors duration-700 ${isDarkMode ? 'bg-slate-950' : 'bg-white'}`}>
         <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px]"></div>
         <div className="absolute bottom-[20%] right-[10%] w-64 h-64 bg-purple-500/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 3, repeat: Infinity }}>
              <Sparkles className={isDarkMode ? "text-cyan-400" : "text-blue-600"} size={40} />
            </motion.div>
            <h2 className={`text-6xl md:text-9xl font-black tracking-tighter transition-colors duration-500 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              CORE <span className="gradient-text">ARSENAL</span>
            </h2>
          </div>
          <p className={`text-xl md:text-3xl font-light max-w-3xl mx-auto leading-relaxed transition-colors duration-500 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            Every line of code is a brushstroke. <span className={`${isDarkMode ? 'text-cyan-400' : 'text-blue-600'} font-medium`}>Click on any skill</span> to unlock the technical depth and mastery behind it.
          </p>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-1 lg:grid-cols-2 gap-12"
        >
          {(['core', 'backend', 'design', 'other'] as const).map((category) => (
            <motion.div 
              key={category} 
              variants={item}
              className={`group/category p-10 glass rounded-[4rem] border transition-all duration-700 ${
                isDarkMode 
                  ? 'hover:border-cyan-500/40 hover:bg-slate-900/60 hover:shadow-[0_0_50px_rgba(0,242,255,0.15)]' 
                  : 'hover:border-blue-500/30 hover:bg-white hover:shadow-[0_20px_50px_rgba(0,0,0,0.05)]'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 mb-16">
                <div className="flex items-center gap-8">
                  <motion.div 
                    whileHover={{ scale: 1.15, rotate: 10 }}
                    className={`p-7 rounded-[2.5rem] shadow-2xl transition-all duration-500 ${
                      isDarkMode 
                        ? 'bg-cyan-500/10 text-cyan-400 neon-glow-cyan group-hover/category:shadow-[0_0_30px_rgba(0,242,255,0.6)] group-hover/category:scale-110' 
                        : 'bg-blue-50 text-blue-600 shadow-blue-100 group-hover/category:shadow-[0_0_25px_rgba(37,99,235,0.2)] group-hover/category:scale-110'
                    }`}
                  >
                    {CATEGORY_ICONS[category]}
                  </motion.div>
                  <div className="flex flex-col">
                    <h3 className={`text-5xl font-black capitalize tracking-tighter mb-2 transition-colors duration-500 ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>{category}</h3>
                    <div className="flex items-center gap-3">
                      <div className={`w-16 h-1.5 rounded-full ${isDarkMode ? 'bg-cyan-500' : 'bg-blue-600'}`}></div>
                      <span className={`text-xs font-black uppercase tracking-[0.25em] ${isDarkMode ? 'text-cyan-500' : 'text-blue-600'}`}>Domain Expert</span>
                    </div>
                  </div>
                </div>

                <div className="flex-1 max-w-sm">
                   <div className={`p-5 rounded-3xl border transition-colors duration-500 ${isDarkMode ? 'bg-slate-950/50 border-white/5' : 'bg-slate-100 border-slate-200'}`}>
                      <p className={`text-sm font-medium leading-relaxed italic transition-colors duration-500 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                        "{CATEGORY_BRIEFS[category]}"
                      </p>
                   </div>
                </div>
              </div>
              
              <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                {SKILLS.filter(s => s.category === category).map((skill) => {
                  const hasInfo = !!TECH_EXPLANATIONS[skill.name];
                  return (
                    <motion.div 
                      key={skill.name} 
                      className="relative group/skill flex flex-col"
                      whileHover={{ scale: 1.03 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                    >
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                          <span className={`text-xl font-black tracking-tight transition-colors duration-500 ${isDarkMode ? 'text-slate-200 group-hover/skill:text-cyan-400' : 'text-slate-700 group-hover/skill:text-blue-600'}`}>
                            {skill.name}
                          </span>
                        </div>
                        <span className={`text-xs font-black font-mono px-3 py-1 rounded-lg ${isDarkMode ? 'text-cyan-500 bg-cyan-500/10' : 'text-blue-600 bg-blue-100'}`}>{skill.level}%</span>
                      </div>
                      
                      <div className={`h-4 rounded-full overflow-hidden mb-6 border transition-all duration-500 ${isDarkMode ? 'bg-slate-950 border-white/5' : 'bg-slate-200 border-slate-300'}`}>
                        <motion.div 
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 2, ease: "easeOut" }}
                          className={`h-full bg-gradient-to-r from-cyan-400 via-purple-500 to-fuchsia-500 transition-all duration-300 ${isDarkMode ? 'shadow-[0_0_20px_rgba(0,242,255,0.4)] group-hover/skill:shadow-[0_0_30px_rgba(0,242,255,0.8)]' : 'group-hover/skill:opacity-80'}`}
                        ></motion.div>
                      </div>

                      {hasInfo && (
                        <motion.button
                          whileHover={{ scale: 1.05, x: 5 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => triggerInteraction(skill.name)}
                          className={`self-start flex items-center gap-2 px-5 py-2.5 rounded-2xl group/btn transition-all duration-300 border ${
                            isDarkMode 
                              ? 'bg-cyan-500/10 hover:bg-cyan-500 border-cyan-500/30' 
                              : 'bg-blue-50 hover:bg-blue-600 border-blue-200 text-blue-600 hover:text-white'
                          }`}
                        >
                          <span className={`text-[10px] font-black uppercase tracking-widest ${isDarkMode ? 'text-cyan-400 group-hover/btn:text-slate-950' : 'group-hover/btn:text-white'}`}>Click Me for Info</span>
                          <Info size={14} className={`${isDarkMode ? 'text-cyan-400 group-hover/btn:text-slate-950' : 'group-hover/btn:text-white'}`} />
                        </motion.button>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
