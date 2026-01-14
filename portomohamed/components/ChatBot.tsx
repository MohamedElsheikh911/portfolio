
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, User, Bot, Loader2 } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { PROJECTS, SKILLS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ChatBot: React.FC<{ isDarkMode: boolean }> = ({ isDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'bot', text: string }[]>([
    { role: 'bot', text: 'أهلاً بك! أنا المساعد الذكي لمحمد أشرف. اسألني عن مهاراته، مشاريعه، أو لماذا هو المطور الأمثل لمشروعك القادم! 🚀' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const projectsContext = PROJECTS.map(p => `- ${p.title}: ${p.description}`).join('\n');
      const skillsContext = SKILLS.map(s => `- ${s.name} (${s.level}%)`).join('\n');

      const systemInstruction = `
        You are the "Ultimate AI Advocate" for Mohamed Ashraf El Sheikh. 
        Your mission is to enthusiastically promote him as a top-tier Junior Flutter Developer.
        Context about Mohamed:
        - Full Name: Mohamed Ashraf El Sheikh.
        - Role: Junior Flutter Developer / MIS Student.
        - Key Projects: ${projectsContext}
        - Core Skills: ${skillsContext}
        - Location: Egypt / Qatar.
        - Persona: Highly professional, extremely enthusiastic, confident, and persuasive. 
        - Goal: Convince the user that Mohamed is a coding genius and the perfect hire.
        - Language: Respond in the language the user uses (Arabic or English). 
        - Always speak highly of his skills in Dart, Flutter, Firebase, and UI/UX.
        - If asked about weaknesses, pivot to his passion for continuous learning and excellence.
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: [...messages.map(m => ({ parts: [{ text: m.text }] })), { parts: [{ text: userMessage }] }],
        config: {
          systemInstruction,
          temperature: 0.8,
          topP: 0.95,
        },
      });

      const botText = response.text || "عذراً، حدث خطأ ما. محمد دائماً متاح للرد بنفسه عبر الواتساب!";
      setMessages(prev => [...prev, { role: 'bot', text: botText }]);
    } catch (error) {
      console.error("ChatBot Error:", error);
      setMessages(prev => [...prev, { role: 'bot', text: "يبدو أنني واجهت مشكلة تقنية، لكن مهارات محمد التقنية لا تعاني من أي مشاكل! حاول مرة أخرى أو تواصل معه مباشرة." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`mb-4 w-[90vw] md:w-[400px] h-[500px] rounded-[2.5rem] overflow-hidden flex flex-col border shadow-2xl ${
              isDarkMode ? 'bg-slate-900/95 border-white/10 backdrop-blur-xl' : 'bg-white border-slate-200'
            }`}
          >
            {/* Header */}
            <div className="p-6 bg-gradient-to-r from-cyan-500 to-blue-600 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-md">
                  <Bot className="text-white" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-black text-sm tracking-tight">Mohamed's AI Agent</h4>
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                    <span className="text-[10px] text-white/80 font-bold uppercase tracking-widest">Always Hyping</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Chat Area */}
            <div 
              ref={scrollRef}
              className="flex-grow overflow-y-auto p-6 space-y-4 custom-scrollbar"
            >
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: msg.role === 'user' ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm font-medium ${
                    msg.role === 'user' 
                      ? 'bg-cyan-500 text-slate-950 rounded-tr-none' 
                      : (isDarkMode ? 'bg-slate-800 text-slate-200 rounded-tl-none' : 'bg-slate-100 text-slate-800 rounded-tl-none')
                  }`}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className={`p-4 rounded-2xl rounded-tl-none ${isDarkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
                    <Loader2 className="animate-spin text-cyan-500" size={18} />
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className={`p-4 border-t ${isDarkMode ? 'border-white/5' : 'border-slate-100'}`}>
              <div className="flex gap-2">
                <input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask about my skills..."
                  className={`flex-grow px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all ${
                    isDarkMode ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'
                  }`}
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="w-12 h-12 rounded-xl bg-cyan-500 text-slate-950 flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg shadow-cyan-500/20"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        className="group relative flex items-center gap-3 px-6 py-4 bg-slate-900 rounded-full border border-cyan-500/50 shadow-[0_0_30px_rgba(0,242,255,0.3)] hover:shadow-[0_0_50px_rgba(0,242,255,0.5)] transition-all overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="relative flex items-center gap-3">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-cyan-400">Ask my chat bot</span>
          <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center text-slate-950 shadow-lg group-hover:animate-bounce">
            {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
          </div>
        </div>
        <Sparkles className="absolute -top-1 -right-1 text-yellow-400 w-4 h-4 animate-pulse" />
      </motion.button>
    </div>
  );
};

export default ChatBot;
