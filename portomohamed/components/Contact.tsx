
import React from 'react';
import { Mail, Phone, MapPin, Send, Instagram, Linkedin, Github, Facebook } from 'lucide-react';

interface ContactProps {
  triggerInteraction: (type: 'flutter' | 'cyber' | 'thanks') => void;
}

const Contact: React.FC<ContactProps> = ({ triggerInteraction }) => {
  const info = [
    { icon: <Mail className="w-5 h-5" />, title: "Email", value: "medoelesheikh@gmail.com" },
    { icon: <Phone className="w-5 h-5" />, title: "WhatsApp (EG)", value: "+20 101 761 5214" },
    { icon: <Phone className="w-5 h-5" />, title: "WhatsApp (QA)", value: "+974 6692 2943" },
    { icon: <MapPin className="w-5 h-5" />, title: "Base", value: "Egypt / Qatar" },
  ];

  const socials = [
    { icon: Github, href: "https://github.com/MohamedElsheikh911" },
    { icon: Linkedin, href: "#" },
    { icon: Instagram, href: "https://www.instagram.com/mo_elsheikh_official/?hl=ar" },
    { icon: Facebook, href: "https://www.facebook.com/share/1DcRpPJz3A/" },
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    const subject = encodeURIComponent(`Portfolio Message from ${name}`);
    const body = encodeURIComponent(`Hello Mohamed,\n\nYou have received a new brief from your portfolio:\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}\n\n---`);
    
    // Redirecting to user's mail client
    window.location.href = `mailto:medoelesheikh@gmail.com?subject=${subject}&body=${body}`;
    
    triggerInteraction('thanks');
  };

  return (
    <div className="py-32 max-w-7xl mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-20">
        <div>
          <h2 className="text-6xl font-black mb-8 tracking-tighter">LET'S <span className="gradient-text">CONNECT</span></h2>
          <p className="text-slate-400 text-xl mb-12 font-light leading-relaxed">
            Ready to scale your next project? Drop a message or find me on professional networks.
          </p>

          <div className="space-y-8 mb-16">
            {info.map((item, i) => (
              <div key={i} className="flex items-start gap-6 p-8 bg-slate-900/40 border border-slate-800 rounded-[2rem] group hover:border-cyan-500/50 transition-all">
                <div className="p-4 bg-slate-950 rounded-2xl text-cyan-400 group-hover:scale-110 transition-transform neon-glow-cyan">
                  {item.icon}
                </div>
                <div>
                  <div className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">{item.title}</div>
                  <div className="text-xl font-black text-white group-hover:text-cyan-400 transition-colors">{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-6">
            {socials.map((social, i) => (
              <a 
                key={i} 
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-16 h-16 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all hover:-translate-y-2"
              >
                <social.icon size={32} />
              </a>
            ))}
          </div>
        </div>

        <div className="glass p-10 md:p-14 rounded-[3rem] shadow-2xl">
          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Identity</label>
                <input 
                  name="name"
                  type="text" 
                  placeholder="Full Name"
                  className="w-full px-6 py-5 bg-slate-950 border border-slate-800 rounded-2xl focus:outline-none focus:border-cyan-500 transition-colors text-white font-bold"
                  required
                />
              </div>
              <div className="space-y-3">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Email</label>
                <input 
                  name="email"
                  type="email" 
                  placeholder="name@email.com"
                  className="w-full px-6 py-5 bg-slate-950 border border-slate-800 rounded-2xl focus:outline-none focus:border-cyan-500 transition-colors text-white font-bold"
                  required
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="text-xs font-black uppercase tracking-widest text-slate-400 ml-2">Objective</label>
              <textarea 
                name="message"
                rows={6}
                placeholder="Share your vision..."
                className="w-full px-6 py-5 bg-slate-950 border border-slate-800 rounded-2xl focus:outline-none focus:border-cyan-500 transition-colors text-white resize-none font-medium"
                required
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full py-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black rounded-2xl hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:scale-[1.03] transition-all flex items-center justify-center gap-3 tracking-widest text-lg"
            >
              SEND BRIEF
              <Send size={24} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
