
import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { PROJECTS } from '../constants';
import { ChevronRight, Zap, Info, ArrowUpRight, Clock, UserCheck, Settings, CheckCircle } from 'lucide-react';

const Projects: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  const tagContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const tagVariants: Variants = {
    hidden: { opacity: 0, scale: 0.5, y: 10 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 15 }
    },
    hover: {
      scale: 1.1,
      backgroundColor: "rgba(34, 211, 238, 0.2)",
      borderColor: "rgba(34, 211, 238, 0.5)",
      transition: { duration: 0.2 }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
    hover: {
      scale: 1.02,
      y: -8,
      boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
      transition: { type: "spring", stiffness: 400, damping: 30 }
    }
  };

  return (
    <div className="py-32 max-w-7xl mx-auto px-6">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-cyan-400 font-black tracking-[0.3em] uppercase text-sm">
            <Zap className="w-4 h-4 neon-glow-cyan" /> Selected Works
          </div>
          <h2 className="text-5xl md:text-8xl font-black tracking-tighter">PROJECT <span className="gradient-text">GALAXY</span></h2>
        </div>
        <div className="flex items-center gap-6">
          <div className="h-16 w-px bg-slate-200 dark:bg-slate-800 hidden md:block"></div>
          <div className="text-right">
            <div className="text-4xl font-black text-cyan-400 neon-glow-cyan">{PROJECTS.length.toString().padStart(2, '0')}</div>
            <div className="text-slate-500 uppercase font-bold text-xs tracking-widest">Masterpieces</div>
          </div>
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 items-start">
        {PROJECTS.map((project, index) => (
          <motion.div 
            key={project.id}
            layout
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            whileHover="hover"
            transition={{ 
              delay: index * 0.1, 
              layout: { duration: 0.4, ease: "easeOut" }
            }}
            className="group relative bg-white dark:bg-[#0f172a] rounded-[3rem] overflow-hidden border border-slate-200 dark:border-white/5 shadow-premium dark:shadow-2xl flex flex-col transition-all duration-500"
          >
            <div className="relative aspect-video overflow-hidden">
              <motion.img 
                variants={{ hover: { scale: 1.12 } }}
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/90 dark:from-[#0f172a]/90 via-transparent to-transparent"></div>
              <div className="absolute top-6 right-6 px-4 py-2 glass rounded-full text-[10px] font-black uppercase text-cyan-500 dark:text-cyan-400 tracking-widest border border-cyan-500/20">
                Active Build
              </div>
            </div>

            <div className="p-10 flex-grow flex flex-col">
              <motion.div variants={tagContainerVariants} className="flex flex-wrap gap-2 mb-8">
                {project.tags.map(tag => (
                  <motion.span 
                    key={tag}
                    variants={tagVariants}
                    className="px-4 py-1.5 bg-cyan-500/5 dark:bg-cyan-500/10 text-[10px] font-black uppercase tracking-widest text-cyan-600 dark:text-cyan-300 rounded-xl border border-cyan-500/20 whitespace-nowrap"
                  >
                    {tag}
                  </motion.span>
                ))}
              </motion.div>
              
              <h3 className="text-3xl font-black mb-4 group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors tracking-tight flex items-center justify-between text-slate-900 dark:text-white">
                {project.title}
                <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              
              <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed mb-8 font-medium">
                {project.description}
              </p>
              
              <AnimatePresence initial={false}>
                {expandedId === project.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <motion.div 
                      initial={{ y: 20 }}
                      animate={{ y: 0 }}
                      className="mb-8 p-8 bg-slate-50 dark:bg-slate-900/60 rounded-[2.5rem] border border-slate-200 dark:border-white/5 shadow-inner backdrop-blur-sm space-y-8"
                    >
                      {/* Meta Details */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-cyan-600 dark:text-cyan-500/60">
                            <UserCheck size={12} /> My Role
                          </div>
                          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">{project.role}</div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-cyan-600 dark:text-cyan-500/60">
                            <Clock size={12} /> Duration
                          </div>
                          <div className="text-xs font-bold text-slate-700 dark:text-slate-200">{project.timeline}</div>
                        </div>
                      </div>

                      {/* Summary */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 font-black text-[11px] uppercase tracking-widest">
                          <Info className="w-4 h-4" /> The Mission
                        </div>
                        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 italic font-light">
                          {project.functionalDescription}
                        </p>
                      </div>

                      {/* Key Features */}
                      <div className="space-y-3">
                         <div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 font-black text-[11px] uppercase tracking-widest">
                          <CheckCircle className="w-4 h-4" /> Core Innovations
                        </div>
                        <div className="space-y-2">
                          {project.keyFeatures.map((feat, i) => (
                            <div key={i} className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-medium">
                              <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_5px_rgba(34,211,238,0.5)]"></div>
                              {feat}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Stack */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-cyan-600 dark:text-cyan-400 font-black text-[11px] uppercase tracking-widest">
                          <Settings className="w-4 h-4" /> Logic Architecture
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech, i) => (
                            <span key={i} className="px-3 py-1 bg-white dark:bg-slate-950 border border-slate-200 dark:border-white/5 rounded-lg text-[10px] text-slate-500 font-bold uppercase">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
              
              <div className="mt-auto">
                <motion.button 
                  onClick={(e) => { e.stopPropagation(); toggleExpand(project.id); }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-5 rounded-2xl flex items-center justify-center gap-3 transition-all font-black uppercase tracking-widest text-xs border ${
                    expandedId === project.id 
                    ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/40' 
                    : 'bg-slate-900 dark:bg-slate-800 text-white border-transparent hover:bg-cyan-500 hover:text-slate-950 hover:shadow-[0_10px_30px_rgba(34,211,238,0.4)] transition-all'
                  }`}
                >
                  {expandedId === project.id ? 'Hide Dossier' : 'Access Project Dossier'}
                  <motion.div animate={{ rotate: expandedId === project.id ? 180 : 0 }}>
                    <ChevronRight className="w-5 h-5" />
                  </motion.div>
                </motion.button>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
