
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X } from 'lucide-react';

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ isDarkMode, toggleTheme }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'}`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className={`flex justify-between items-center transition-all duration-500 px-6 py-3 rounded-full ${isScrolled ? 'glass shadow-2xl' : 'bg-transparent'}`}>
          <motion.a 
            href="#home" 
            whileHover={{ scale: 1.1 }}
            className={`text-2xl font-black tracking-tighter ${isDarkMode ? 'text-white' : 'text-slate-900'}`}
          >
            MR<span className="text-cyan-400">.</span>
          </motion.a>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -2, color: '#00f2ff' }}
                className={`text-[11px] font-black uppercase tracking-[0.2em] transition-colors ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}
              >
                {link.name}
              </motion.a>
            ))}
            
            <motion.button
              onClick={toggleTheme}
              whileHover={{ rotate: 15, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-200 text-slate-800'}`}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>

            <motion.a 
              href="mailto:medoelesheikh@gmail.com"
              whileHover={{ scale: 1.05, boxShadow: isDarkMode ? '0 0 15px rgba(0, 242, 255, 0.4)' : 'none' }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 text-[11px] font-black rounded-full uppercase tracking-widest transition-all text-center inline-block ${
                isDarkMode ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-white'
              }`}
            >
              Hire Me
            </motion.a>
          </div>

          <div className="md:hidden flex items-center space-x-4">
             <button onClick={toggleTheme} className={isDarkMode ? 'text-yellow-400' : 'text-slate-800'}>
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className={isDarkMode ? 'text-slate-200' : 'text-slate-800'}>
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`md:hidden overflow-hidden mt-2 mx-6 rounded-3xl ${isDarkMode ? 'bg-slate-900' : 'bg-white shadow-xl'}`}
          >
            <div className="flex flex-col p-6 space-y-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-sm font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="mailto:medoelesheikh@gmail.com"
                className={`text-sm font-black uppercase tracking-widest py-3 px-6 rounded-2xl text-center ${isDarkMode ? 'bg-cyan-500 text-slate-950' : 'bg-slate-900 text-white'}`}
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
