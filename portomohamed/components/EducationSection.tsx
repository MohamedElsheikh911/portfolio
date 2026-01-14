
import React from 'react';
import { GraduationCap, Calendar } from 'lucide-react';
import { EDUCATION } from '../constants';

const EducationSection: React.FC = () => {
  return (
    <div className="py-24 px-6 max-w-2xl ml-auto lg:pr-12">
      <div className="flex items-center gap-3 text-cyan-400 font-mono mb-6">
        <GraduationCap className="w-6 h-6" />
        <span className="uppercase tracking-[0.2em] font-bold">Education</span>
      </div>
      <h2 className="text-4xl font-bold mb-12">Academic <span className="text-white">Milestones</span></h2>

      <div className="space-y-12">
        {EDUCATION.map((edu, i) => (
          <div key={i} className="relative pl-8 border-l-2 border-slate-800">
            <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-cyan-500 shadow-[0_0_15px_rgba(34,211,238,0.5)]"></div>
            <div className="flex items-center gap-2 text-sm text-cyan-400 mb-2 font-mono">
              <Calendar className="w-4 h-4" />
              {edu.period}
            </div>
            <h3 className="text-2xl font-bold mb-2">{edu.degree}</h3>
            <div className="text-xl text-slate-300 font-medium mb-4">{edu.institution}</div>
            <p className="text-slate-400 leading-relaxed">
              {edu.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EducationSection;
