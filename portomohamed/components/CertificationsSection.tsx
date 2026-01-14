
import React from 'react';
import { Award, ShieldCheck, HelpCircle, ArrowRight, Info } from 'lucide-react';
import { CERTIFICATIONS, TECH_EXPLANATIONS } from '../constants';
import { motion } from 'framer-motion';

interface CertsProps {
  triggerInteraction: (typeOrSkill: string) => void;
}

const CertificationsSection: React.FC<CertsProps> = ({ triggerInteraction }) => {
  return (
    <div className="py-24 px-6 max-w-2xl mr-auto lg:pl-12">
      <div className="flex items-center gap-3 text-purple-400 font-mono mb-6">
        <Award className="w-6 h-6" />
        <span className="uppercase tracking-[0.2em] font-bold">Certifications</span>
      </div>
      <h2 className="text-4xl font-bold mb-12">Verified <span className="text-white">Excellence</span></h2>

      <div className="grid sm:grid-cols-2 gap-6">
        {CERTIFICATIONS.map((cert, i) => {
          const hasInfo = !!TECH_EXPLANATIONS[cert.issuer];
          return (
            <motion.div 
              key={i} 
              whileHover={{ y: -5 }}
              className="group p-6 bg-slate-950 border border-slate-800 rounded-3xl hover:border-purple-500/50 transition-all flex flex-col h-full"
            >
              <div className="w-14 h-14 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-500/20 transition-colors shadow-xl">
                <ShieldCheck className="w-8 h-8 text-purple-400" />
              </div>
              
              <h4 className="font-black text-white text-lg leading-tight mb-2 group-hover:text-purple-300 transition-colors">
                {cert.name} <br />
                <span className="text-[10px] text-slate-500 font-medium uppercase tracking-[0.2em] block mt-1">from {cert.issuer}</span>
              </h4>

              <div className="mt-auto pt-6 flex flex-col gap-3">
                {hasInfo && (
                  <button 
                    onClick={() => triggerInteraction(cert.issuer)}
                    className="flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-[9px] font-black uppercase tracking-widest text-cyan-400 hover:text-slate-950 hover:bg-cyan-500 hover:border-cyan-500 transition-all group/btn"
                  >
                    Click for Info <Info size={12} className="text-cyan-500 group-hover/btn:text-slate-950" />
                  </button>
                )}
                <div className="h-px bg-slate-900 w-full opacity-50 mt-2"></div>
                <span className="text-[9px] font-black text-purple-500/60 uppercase tracking-widest">Industry Standard</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default CertificationsSection;
