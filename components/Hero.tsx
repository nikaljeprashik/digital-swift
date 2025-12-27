
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen pt-40 pb-20 overflow-hidden flex flex-col justify-center">
      {/* Background Large Text Overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none">
        <h1 className="text-[20vw] font-black text-white leading-none opacity-40 tracking-tighter">
          PORTFOLIO
        </h1>
      </div>

      <div className="container mx-auto px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="mb-10 inline-flex items-center gap-4 px-5 py-1.5 rounded-full border border-black/10 bg-white/40">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9bc8a2]"></span>
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-black/60">Join the Elite Creator Network</span>
          </div>

          <div className="relative mb-20">
            {/* Abstract Industrial Composition */}
            <div className="relative w-80 h-80 md:w-[450px] md:h-[450px] flex items-center justify-center">
              {/* Green Organic Shape (4-petal) */}
              <svg viewBox="0 0 200 200" className="absolute w-48 h-48 -top-16 -left-12 abstract-float fill-[#9bc8a2] opacity-90">
                 <path d="M100 0 C120 40 160 40 200 60 C160 80 160 120 100 200 C40 120 40 80 0 60 C40 40 80 40 100 0 Z M100 70 C85 70 70 85 70 100 C70 115 85 130 100 130 C115 130 130 115 130 100 C130 85 115 70 100 70 Z" />
              </svg>
              {/* Orange Geometric Ring */}
              <div className="absolute w-72 h-72 md:w-96 md:h-96 border-[24px] border-[#eb9c6f] rounded-full opacity-80 abstract-float shadow-xl" style={{ animationDelay: '-3s' }}></div>
              {/* Lavender Metallic Blob Approximation */}
              <div className="absolute w-32 h-32 md:w-48 md:h-48 bg-[#b4b4d8] rounded-[3rem] blur-sm abstract-float -bottom-8 -right-8 opacity-70" style={{ animationDelay: '-6s' }}></div>
              
              {/* Core Text Box */}
              <div className="relative z-10 w-full h-full bg-white/30 backdrop-blur-2xl rounded-[3rem] border border-white/50 shadow-2xl flex flex-col items-center justify-center p-12">
                <h1 className="text-6xl md:text-8xl font-black mb-0 leading-[0.8] tracking-tighter text-black uppercase">
                  DIGITAL <br /> SWIFT
                </h1>
                <p className="mt-4 text-[11px] font-black uppercase tracking-[0.6em] text-black/20">CREATOR HUB</p>
              </div>
            </div>
          </div>

          <div className="max-w-3xl mx-auto">
            <p className="text-base md:text-xl text-black/50 mb-12 leading-relaxed font-bold uppercase tracking-widest max-w-2xl mx-auto">
              We're opening doors for passionate influencers to collaborate with a fast-growing digital brand. Partner with industry experts to scale your impact.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a href="#apply" className="w-full sm:w-auto px-12 py-5 bg-black text-white rounded-full font-black text-xs uppercase tracking-[0.3em] hover:scale-105 transition-transform shadow-xl shadow-black/10">
                Apply Now
              </a>
              <a href="#benefits" className="w-full sm:w-auto px-12 py-5 border border-black/10 hover:bg-white/40 rounded-full font-black text-xs uppercase tracking-[0.3em] transition-all">
                The Program
              </a>
            </div>
            
            <div className="mt-20 flex flex-wrap justify-center gap-12 pt-10 border-t border-black/5">
              {[
                { label: 'Instagram', color: '#1a1a1a' },
                { label: 'TikTok', color: '#1a1a1a' },
                { label: 'YouTube', color: '#1a1a1a' },
                { label: 'X / Twitter', color: '#1a1a1a' }
              ].map((p) => (
                <div key={p.label} className="text-center group cursor-pointer">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-black/20 group-hover:text-black transition-colors">{p.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
