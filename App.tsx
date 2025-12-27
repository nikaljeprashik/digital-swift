
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Benefits from './components/Benefits';
import AIAssistant from './components/AIAssistant';
import ApplicationForm from './components/ApplicationForm';
import Logo from './components/Logo';

const App: React.FC = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <div className="reveal active">
          <Hero />
        </div>
        
        <Benefits />
        
        <AIAssistant />
        
        <ApplicationForm />
      </main>

      <footer className="py-24 border-t border-black/5 bg-[#dcdcdc] reveal">
        <div className="container mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-20 mb-24">
            <div>
              <div className="flex items-center gap-4 mb-10">
                <Logo className="w-10 h-10" />
                <span className="text-xl font-black uppercase tracking-tighter">DigitalSwift</span>
              </div>
              <p className="text-[10px] font-bold text-black/30 uppercase tracking-[0.25em] max-w-sm leading-relaxed">
                Industrial design meets digital creativity. The leading high-performance digital brand for world-class creators and innovators. Build your future with us.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-20">
              <div>
                <h6 className="text-[10px] font-black uppercase tracking-[0.5em] mb-10 text-black/20">Archive</h6>
                <ul className="space-y-5 text-[10px] font-bold text-black/50 uppercase tracking-[0.25em]">
                  <li><a href="#" className="hover:text-black transition-colors">Creators</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Campaigns</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">Technology</a></li>
                </ul>
              </div>
              <div>
                <h6 className="text-[10px] font-black uppercase tracking-[0.5em] mb-10 text-black/20">Connect</h6>
                <ul className="space-y-5 text-[10px] font-bold text-black/50 uppercase tracking-[0.25em]">
                  <li><a href="#" className="hover:text-black transition-colors">Instagram</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">X / Twitter</a></li>
                  <li><a href="#" className="hover:text-black transition-colors">LinkedIn</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-14 border-t border-black/10 gap-8">
            <span className="text-[9px] font-black uppercase tracking-[0.6em] text-black/20">
              &copy; {new Date().getFullYear()} DigitalSwift Global Hub. Est. 2025
            </span>
            <div className="flex gap-14 text-[9px] font-black uppercase tracking-[0.4em] text-black/20">
               <a href="#" className="hover:text-black transition-colors">Legal Architecture</a>
               <a href="#" className="hover:text-black transition-colors">Privacy Protocols</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
