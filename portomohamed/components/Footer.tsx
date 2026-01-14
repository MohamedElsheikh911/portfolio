
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-black text-white">
          MR<span className="text-cyan-400">.</span>
        </div>
        <div className="text-slate-500 text-sm">
          © {new Date().getFullYear()} Mohamed Ashraf El Sheikh. All rights reserved.
        </div>
        <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
          <a href="#home" className="hover:text-cyan-400 transition-colors">Privacy</a>
          <a href="#home" className="hover:text-cyan-400 transition-colors">Terms</a>
          <a href="#home" className="hover:text-cyan-400 transition-colors">Cookies</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
