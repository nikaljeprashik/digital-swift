
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { Message } from '../types';

const AIAssistant: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Welcome to the DigitalSwift Strategist hub. I can help you understand our partnership tiers, give you content ideas, or explain our brand values. How can I assist your creative journey today?',
      timestamp: Date.now(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => scrollToBottom(), [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    const history = messages.map(m => ({ role: m.role === 'assistant' ? 'model' as const : 'user' as const, parts: [{ text: m.content }] }));
    const aiResponse = await geminiService.getChatResponse(input, history);
    setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'assistant', content: aiResponse, timestamp: Date.now() }]);
    setIsLoading(false);
  };

  return (
    <section id="faq" className="py-32 relative reveal">
      <div className="container mx-auto px-8">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-20">
          <div className="w-full md:w-1/3">
             <div className="w-14 h-14 bg-black flex items-center justify-center rounded-2xl mb-10">
                <i className="fas fa-brain text-white text-2xl"></i>
             </div>
             <h2 className="text-4xl font-black uppercase tracking-tighter leading-tight mb-8">PARTNERSHIP <br /> STRATEGIST.</h2>
             <p className="text-[10px] font-black text-black/40 uppercase tracking-[0.3em] leading-relaxed mb-10">
                Architect your partnership blueprint with our neural consultant.
             </p>
             <div className="space-y-3">
                <button onClick={() => setInput("Give me 3 content ideas for DigitalSwift")} className="w-full text-left px-5 py-3 rounded-xl bg-white/40 border border-black/5 hover:bg-white transition-all text-[9px] font-black uppercase tracking-widest text-black/60">
                   Hook Analysis
                </button>
                <button onClick={() => setInput("What are the partnership tiers?")} className="w-full text-left px-5 py-3 rounded-xl bg-white/40 border border-black/5 hover:bg-white transition-all text-[9px] font-black uppercase tracking-widest text-black/60">
                   Tier Documentation
                </button>
             </div>
          </div>

          <div className="w-full md:w-2/3">
             <div className="bg-white/40 border border-black/5 rounded-[3rem] overflow-hidden flex flex-col h-[550px] shadow-sm">
                <div className="px-8 py-5 border-b border-black/5 flex justify-between items-center bg-gray-50/20">
                   <p className="text-[10px] font-black uppercase tracking-widest opacity-20">Strategist Engine V.3</p>
                   <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9bc8a2] animate-pulse"></span>
                      <span className="text-[9px] font-black uppercase tracking-widest opacity-30">Secure Link</span>
                   </div>
                </div>
                <div className="flex-1 overflow-y-auto p-8 space-y-6">
                   {messages.map((m) => (
                     <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] px-6 py-4 rounded-3xl text-[11px] font-bold uppercase tracking-widest leading-relaxed ${m.role === 'user' ? 'bg-black text-white shadow-xl shadow-black/10' : 'bg-white/60 text-black/60'}`}>
                          {m.content}
                        </div>
                     </div>
                   ))}
                   {isLoading && (
                     <div className="flex justify-start">
                        <div className="px-6 py-4 rounded-2xl bg-white/40 flex gap-2">
                           <div className="w-1 h-1 bg-black/20 rounded-full animate-bounce"></div>
                           <div className="w-1 h-1 bg-black/20 rounded-full animate-bounce" style={{animationDelay:'0.2s'}}></div>
                           <div className="w-1 h-1 bg-black/20 rounded-full animate-bounce" style={{animationDelay:'0.4s'}}></div>
                        </div>
                     </div>
                   )}
                   <div ref={chatEndRef} />
                </div>
                <div className="p-6 bg-gray-100/30 border-t border-black/5">
                   <div className="relative group">
                      <input 
                        type="text" 
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && handleSend()}
                        placeholder="Consult strategist..."
                        className="w-full bg-transparent border-b border-black/10 py-3 focus:border-black outline-none transition-all text-[11px] font-bold uppercase tracking-widest placeholder:text-black/10"
                      />
                      <button onClick={handleSend} className="absolute right-0 bottom-3 w-8 h-8 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition-transform">
                        <i className="fas fa-arrow-right text-[10px]"></i>
                      </button>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIAssistant;
