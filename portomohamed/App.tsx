
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import EducationSection from './components/EducationSection';
import CertificationsSection from './components/CertificationsSection';
import Languages from './components/Languages';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import { Smartphone, ShieldAlert, CheckCircle2, Database, Palette, Code, X, Sparkles, ExternalLink, Briefcase, Heart, Download, User, Mail, Phone, MapPin } from 'lucide-react';
import { TECH_EXPLANATIONS, PROJECTS, SKILLS, CERTIFICATIONS, EDUCATION } from './constants';
import confetti from 'canvas-confetti';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeInteraction, setActiveInteraction] = useState<{type: string, title: string, body: string, link?: string} | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
      document.body.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const triggerInteraction = (typeOrSkill: string) => {
    if (TECH_EXPLANATIONS[typeOrSkill]) {
      const info = TECH_EXPLANATIONS[typeOrSkill];
      setActiveInteraction({ type: info.type, title: info.title, body: info.text, link: info.link });
      return;
    }

    const contents: Record<string, any> = {
      flutter: { 
        title: "FLUTTER ENGINE", 
        body: "Flutter is Google's UI toolkit for building beautiful, natively compiled applications for mobile, web, and desktop from a single codebase." 
      },
      cyber: { 
        title: "SECURITY LAYER", 
        body: "Implementing robust encryption and secure data handling patterns to ensure user privacy and platform integrity." 
      },
      thanks: { 
        title: "MISSION SUCCESS", 
        body: "Your message has been received! I'll reach out shortly to discuss how we can revolutionize your digital presence." 
      }
    };
    
    if (contents[typeOrSkill]) {
      setActiveInteraction({ type: typeOrSkill as any, ...contents[typeOrSkill] });
      if (typeOrSkill === 'thanks') {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#00f2ff', '#ff00ea', '#bc13fe']
        });
      }
    }
  };

  const handleDownloadCV = () => {
    setIsResumeOpen(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const getIcon = (type: string) => {
    switch(type) {
      case 'flutter': return <Smartphone size={64} className="neon-glow-cyan" />;
      case 'cyber': return <ShieldAlert size={64} className="text-purple-400" />;
      case 'thanks': return <CheckCircle2 size={64} className="text-emerald-400" />;
      case 'database': return <Database size={64} className="text-blue-400" />;
      case 'design': return <Palette size={64} className="text-pink-400" />;
      case 'code': return <Code size={64} className="text-emerald-400" />;
      case 'business': return <Briefcase size={64} className="text-yellow-400" />;
      default: return <Sparkles size={64} className="text-cyan-400" />;
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-700 ease-in-out overflow-x-hidden ${isDarkMode ? 'bg-slate-950 text-slate-200' : 'bg-slate-50 text-slate-900'}`}>
      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      
      <main className="no-print">
        <section id="home"><Hero triggerInteraction={triggerInteraction} isDarkMode={isDarkMode} onDownloadCV={handleDownloadCV} /></section>
        <section id="about"><About /></section>
        <section id="skills"><Skills triggerInteraction={triggerInteraction} isDarkMode={isDarkMode} /></section>
        <section id="projects"><Projects /></section>
        
        <div className={`grid md:grid-cols-2 gap-0 border-y transition-colors duration-500 ${isDarkMode ? 'border-slate-800' : 'border-slate-200'}`}>
          <section id="education" className={`transition-colors duration-500 ${isDarkMode ? 'bg-slate-900/30' : 'bg-white'}`}>
            <EducationSection />
          </section>
          <section id="certifications" className={`transition-colors duration-500 ${isDarkMode ? 'bg-slate-900/50' : 'bg-slate-100/50'}`}>
            <CertificationsSection triggerInteraction={triggerInteraction} />
          </section>
        </div>
        
        <Languages />
        <section id="contact"><Contact triggerInteraction={triggerInteraction} /></section>
      </main>
      
      <Footer />

      {/* ChatBot Component */}
      <ChatBot isDarkMode={isDarkMode} />

      {/* CV Modal */}
      <AnimatePresence>
        {isResumeOpen && (
          <div id="resume-modal-container" className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-10 no-print">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setIsResumeOpen(false)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl no-print" 
            />
            
            <motion.div 
              initial={{ scale: 0.9, y: 50, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 50, opacity: 0 }}
              className={`relative max-w-5xl w-full h-[90vh] md:h-[95vh] overflow-hidden rounded-[3rem] border flex flex-col ${isDarkMode ? 'bg-slate-900 border-white/10 shadow-2xl' : 'bg-white border-slate-200 shadow-2xl'}`}
            >
              <div className="p-8 border-b border-white/5 flex justify-between items-center bg-slate-950/20 backdrop-blur-md no-print">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-cyan-500 rounded-2xl text-slate-950">
                    <Download size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tight">Curriculum Vitae</h3>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Mohamed Ashraf El Sheikh</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => {
                        window.print();
                    }} 
                    className="flex items-center gap-3 px-6 py-3 bg-cyan-500 text-slate-950 font-black rounded-xl hover:scale-105 transition-all text-xs tracking-widest shadow-lg shadow-cyan-500/20"
                  >
                    GENERATE PDF
                  </button>
                  <button onClick={() => setIsResumeOpen(false)} className="p-3 hover:bg-white/5 rounded-full transition-colors text-slate-400">
                    <X size={24} />
                  </button>
                </div>
              </div>

              <div className="flex-grow overflow-y-auto p-10 md:p-16 bg-white text-slate-900 scroll-smooth">
                {/* Visual Resume Content */}
                <div id="resume-content" className="max-w-4xl mx-auto space-y-16">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row justify-between items-start gap-10 border-b-4 border-slate-900 pb-10">
                    <div>
                      <h1 className="text-6xl font-black tracking-tighter uppercase mb-2">Mohamed Ashraf</h1>
                      <h2 className="text-3xl font-bold text-blue-600 uppercase tracking-tight mb-4">Junior Flutter Developer</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-sm font-bold text-slate-600">
                        <span className="flex items-center gap-2"><Mail size={16} className="text-blue-500" /> medoelesheikh@gmail.com</span>
                        <span className="flex items-center gap-2"><MapPin size={16} className="text-blue-500" /> Egypt / Qatar</span>
                        <span className="flex items-center gap-2"><Phone size={16} className="text-blue-500" /> +20 101 761 5214 (EG)</span>
                        <span className="flex items-center gap-2"><Phone size={16} className="text-blue-500" /> +974 6692 2943 (QA)</span>
                      </div>
                    </div>
                    <div className="w-32 h-32 bg-slate-900 rounded-3xl flex items-center justify-center text-white text-5xl font-black no-print">
                      MR.
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="space-y-4">
                    <h3 className="text-xl font-black uppercase tracking-[0.2em] border-l-8 border-blue-600 pl-4">Professional Profile</h3>
                    <p className="text-lg leading-relaxed text-slate-700 font-medium">
                      Ambitious Junior Flutter Developer with a strong foundation in Management Information Systems (MIS). Expert in building high-performance cross-platform mobile applications with clean architecture, real-time data integration, and premium UI/UX design. Passionate about bridging business logic with technical excellence.
                    </p>
                  </div>

                  {/* Skills Grid */}
                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-6">
                      <h3 className="text-xl font-black uppercase tracking-[0.2em] border-l-8 border-blue-600 pl-4">Tech Arsenal</h3>
                      <div className="flex flex-wrap gap-2">
                        {SKILLS.map(s => (
                          <span key={s.name} className="px-4 py-2 bg-slate-100 rounded-lg text-xs font-black uppercase tracking-widest border border-slate-200">
                            {s.name} ({s.level}%)
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-6">
                      <h3 className="text-xl font-black uppercase tracking-[0.2em] border-l-8 border-blue-600 pl-4">Education</h3>
                      {EDUCATION.map(edu => (
                        <div key={edu.degree}>
                          <p className="font-black text-blue-600 uppercase text-sm mb-1">{edu.period}</p>
                          <p className="font-black text-slate-900 text-lg leading-tight mb-1">{edu.degree}</p>
                          <p className="font-bold text-slate-500 uppercase text-xs">{edu.institution}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Experience/Projects */}
                  <div className="space-y-8">
                    <h3 className="text-xl font-black uppercase tracking-[0.2em] border-l-8 border-blue-600 pl-4">Key Projects</h3>
                    <div className="space-y-8">
                      {PROJECTS.slice(0, 4).map(p => (
                        <div key={p.id} className="group">
                          <div className="flex justify-between items-baseline mb-2">
                            <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tight">{p.title}</h4>
                            <span className="text-sm font-black text-blue-600">{p.timeline}</span>
                          </div>
                          <p className="text-slate-500 font-bold uppercase text-[10px] tracking-widest mb-3">{p.role}</p>
                          <p className="text-slate-700 leading-relaxed font-medium mb-4">{p.functionalDescription}</p>
                          <div className="flex flex-wrap gap-2">
                            {p.techStack.map(t => <span key={t} className="text-[10px] font-black text-slate-400 uppercase">#{t}</span>)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Certs */}
                  <div className="space-y-6">
                    <h3 className="text-xl font-black uppercase tracking-[0.2em] border-l-8 border-blue-600 pl-4">Certifications</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      {CERTIFICATIONS.map(c => (
                        <div key={c.name} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="font-black text-slate-900 text-xs uppercase mb-1">{c.name}</p>
                          <p className="font-bold text-blue-600 text-[10px] uppercase tracking-widest">{c.issuer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Interactive Overlay Modal */}
      <AnimatePresence mode="wait">
        {activeInteraction && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 no-print">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setActiveInteraction(null)}
              className="absolute inset-0 bg-slate-950/90 backdrop-blur-xl" 
            />
            
            <motion.div 
              initial={{ scale: 0.5, y: 100, opacity: 0, rotateX: 45 }}
              animate={{ scale: 1, y: 0, opacity: 1, rotateX: 0 }}
              exit={{ scale: 0.8, y: 50, opacity: 0, rotateX: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className={`relative max-w-lg w-full p-12 rounded-[4rem] border transition-colors duration-500 ${isDarkMode ? 'bg-slate-900/80 border-white/10 shadow-cyan-500/20 shadow-[0_0_80px_rgba(0,242,255,0.1)]' : 'bg-white border-slate-200 shadow-2xl'}`}
            >
              {/* Decorative Animated Border */}
              <div className={`absolute -inset-[2px] bg-gradient-to-br from-cyan-500 via-purple-500 to-fuchsia-500 rounded-[4rem] blur-sm -z-10 animate-pulse transition-opacity duration-500 ${isDarkMode ? 'opacity-20' : 'opacity-10'}`}></div>

              <button 
                onClick={() => setActiveInteraction(null)}
                className={`absolute top-10 right-10 transition-colors p-2 rounded-full ${isDarkMode ? 'text-slate-400 hover:text-cyan-400 hover:bg-white/5' : 'text-slate-400 hover:text-slate-950 hover:bg-slate-100'}`}
              >
                <X size={28} />
              </button>
              
              <div className="flex flex-col items-center text-center">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 400 }}
                  className="relative"
                >
                  <motion.div 
                    animate={{ 
                      scale: [1, 1.3, 1],
                      opacity: [0.3, 0.1, 0.3]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className={`absolute inset-0 rounded-full blur-2xl transition-colors duration-500 ${isDarkMode ? 'bg-cyan-500' : 'bg-cyan-200'}`}
                  />
                  <div className={`relative mb-10 p-8 rounded-[3rem] transition-colors duration-500 ${isDarkMode ? 'bg-cyan-500/10' : 'bg-cyan-50'}`}>
                    {getIcon(activeInteraction.type)}
                  </div>
                </motion.div>
                
                <h3 className={`text-4xl font-black mb-6 tracking-tighter uppercase leading-none transition-colors duration-500 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  {activeInteraction.title}
                </h3>
                
                <div className="mb-10 relative">
                  <p className={`leading-relaxed font-medium text-xl transition-colors duration-500 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {activeInteraction.body}
                  </p>
                  
                  {activeInteraction.type === 'thanks' && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 }}
                      className="mt-6 flex items-center justify-center gap-2 text-fuchsia-400 font-black text-sm uppercase tracking-widest"
                    >
                      <Heart size={16} fill="currentColor" className="animate-bounce" />
                      Built with Passion
                    </motion.div>
                  )}
                </div>

                <div className="w-full space-y-4">
                  {activeInteraction.link && (
                    <motion.a 
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                      href={activeInteraction.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 transition-all border shadow-xl ${
                        isDarkMode ? 'bg-slate-800 text-white border-white/5 hover:bg-slate-700' : 'bg-slate-100 text-slate-900 border-slate-200 hover:bg-slate-200'
                      }`}
                    >
                      Explore Deep-Dive <ExternalLink size={16} />
                    </motion.a>
                  )}
                  
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveInteraction(null)}
                    className="w-full py-5 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-slate-950 font-black rounded-2xl transition-all shadow-xl shadow-cyan-500/20 uppercase tracking-[0.2em] text-xs"
                  >
                    CONTINUE EXPLORING
                  </motion.button>
                </div>
              </div>

              {/* Character Presence Animation (Abstract) */}
              <div className="absolute -bottom-4 -left-4 pointer-events-none opacity-20">
                <motion.div
                  animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Sparkles size={60} className="text-cyan-400" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
