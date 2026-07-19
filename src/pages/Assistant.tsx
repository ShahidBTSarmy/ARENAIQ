import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, ArrowLeft, ArrowRight, BrainCircuit, Activity, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Assistant() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Welcome to the Arena OS Command Assistant. Try typing 'show map' or 'crowd status'.", sender: 'ai', widget: null }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMsg = { id: Date.now(), text: input, sender: 'user', widget: null };
    setMessages(prev => [...prev, newMsg]);
    setInput('');

    // Simulate AI response with widget
    setTimeout(() => {
      let responseText = "I processed your request.";
      let widget = null;

      if (input.toLowerCase().includes('map')) {
        responseText = "Here is the current live deployment map.";
        widget = 'map';
      } else if (input.toLowerCase().includes('crowd')) {
        responseText = "Crowd density is currently peaking at Sector 4.";
        widget = 'chart';
      }

      setMessages(prev => [...prev, { id: Date.now() + 1, text: responseText, sender: 'ai', widget }]);
    }, 1000);
  };

  return (
    <div className="h-full bg-[#E0E5EC] text-[#2D3748] font-sans flex flex-col overflow-hidden relative">
      <header className="h-16 md:h-20 flex items-center px-6 lg:px-10 sticky top-0 z-30 shrink-0">
        <div className="flex items-center gap-4 ml-10 md:ml-0">
          <Link to="/dashboard" className="md:hidden w-10 h-10 rounded-full clay-card flex items-center justify-center text-[#4A5568]">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="w-10 h-10 rounded-full clay-blue flex items-center justify-center">
            <BrainCircuit className="w-5 h-5 text-[#2A4365]" />
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-display font-black tracking-tight text-[#2D3748]">Intelligence Assistant</h1>
            <p className="text-xs font-bold text-[#718096] uppercase tracking-widest">Contextual Widgets</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-hidden p-4 md:p-6 lg:p-10 flex flex-col max-w-4xl mx-auto w-full">
        
        <div className="flex-1 clay-card p-4 md:p-6 flex flex-col mb-6 overflow-hidden rounded-3xl">
          <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 md:pr-4 space-y-6 flex flex-col">
            
            <AnimatePresence>
              {messages.map(msg => (
                <motion.div 
                  key={msg.id} 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }} 
                  animate={{ opacity: 1, y: 0, scale: 1 }} 
                  className={`flex gap-3 md:gap-4 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}
                >
                   <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full shrink-0 flex items-center justify-center mt-1 ${msg.sender === 'user' ? 'clay-purple' : 'clay-blue'}`}>
                     {msg.sender === 'user' ? <span className="font-black text-[10px] md:text-xs text-[#44337A]">EA</span> : <BrainCircuit className="w-4 h-4 md:w-5 md:h-5 text-[#2A4365]" />}
                   </div>
                   <div className={`clay-card px-4 py-3 md:px-5 md:py-4 text-sm font-bold shadow-sm flex flex-col gap-3 ${msg.sender === 'user' ? 'rounded-tr-sm bg-white/20' : 'rounded-tl-sm'}`}>
                     <p>{msg.text}</p>
                     
                     {/* Dynamic Widgets */}
                     {msg.widget === 'map' && (
                       <div className="w-48 h-32 md:w-64 md:h-40 bg-white/40 rounded-xl flex items-center justify-center border border-white/50 relative overflow-hidden">
                         <div className="absolute w-2 h-2 bg-[#D53F8C] rounded-full animate-ping top-1/3 left-1/3"></div>
                         <div className="absolute w-2 h-2 bg-[#D53F8C] rounded-full top-1/3 left-1/3"></div>
                         <div className="absolute w-2 h-2 bg-[#38A169] rounded-full top-2/3 left-2/3"></div>
                         <p className="text-[#A0AEC0] text-xs font-bold absolute bottom-2 right-2">Map Render</p>
                       </div>
                     )}
                     
                     {msg.widget === 'chart' && (
                       <div className="w-48 h-32 md:w-64 md:h-40 bg-white/40 rounded-xl flex items-end justify-between p-4 border border-white/50 gap-2">
                          {[30, 80, 50, 100, 60].map((h, i) => (
                            <motion.div key={i} initial={{ height: 0 }} animate={{ height: `${h}%` }} className="w-full bg-[#3182CE] rounded-t-sm" />
                          ))}
                       </div>
                     )}

                   </div>
                </motion.div>
              ))}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        </div>

        <form onSubmit={handleSend} className="clay-card p-2 flex items-center rounded-full">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your command..." 
            className="flex-1 bg-transparent border-none focus:outline-none px-4 md:px-6 py-3 md:py-4 font-bold text-[#2D3748] placeholder:text-[#A0AEC0] text-sm md:text-base"
          />
          <button type="submit" disabled={!input.trim()} className="w-10 h-10 md:w-12 md:h-12 rounded-full clay-blue flex items-center justify-center shrink-0 hover:scale-95 transition-transform mr-1 disabled:opacity-50 disabled:hover:scale-100">
            <ArrowRight className="w-4 h-4 md:w-5 md:h-5 text-[#2A4365]" />
          </button>
        </form>

      </div>
    </div>
  );
}
