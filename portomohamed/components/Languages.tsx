
import React from 'react';
import { Languages as LangIcon } from 'lucide-react';

const Languages: React.FC = () => {
  const langs = [
    { name: 'Arabic', level: 100, label: 'Native' },
    { name: 'English', level: 80, label: 'Good Professional Proficiency' },
  ];

  return (
    <div className="py-24 max-w-7xl mx-auto px-6 border-y border-slate-900/50">
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-3 text-cyan-400 font-mono mb-4">
          <LangIcon className="w-5 h-5" />
          <span className="uppercase tracking-[0.2em]">Languages</span>
        </div>
        <h2 className="text-3xl font-bold mb-12">Multilingual Capabilities</h2>

        <div className="w-full max-w-3xl grid md:grid-cols-2 gap-12">
          {langs.map((lang, i) => (
            <div key={i} className="text-center">
              <div className="relative inline-block mb-6">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="60"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    className="text-slate-800"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="60"
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="transparent"
                    strokeDasharray={377}
                    strokeDashoffset={377 - (377 * lang.level) / 100}
                    className="text-cyan-500 transition-all duration-1000 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-xl font-bold font-mono">
                  {lang.level}%
                </div>
              </div>
              <h4 className="text-2xl font-bold text-white mb-2">{lang.name}</h4>
              <p className="text-slate-500 font-medium uppercase tracking-widest text-xs">{lang.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Languages;
