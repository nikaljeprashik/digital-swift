
import React from 'react';

const OpportunityCard: React.FC<{ num: string; icon: string; title: string; tags: string[]; description: string }> = ({ num, icon, title, tags, description }) => (
  <div className="flex flex-col group reveal">
    <div className="flex items-center gap-4 mb-4">
       <span className="text-[11px] font-black border-b-2 border-black/80 pb-0.5">{num}</span>
       <div className="flex-1 hairline opacity-10"></div>
    </div>
    <div className="aspect-[4/5] bg-white/40 rounded-2xl overflow-hidden mb-8 relative p-12 flex flex-col justify-end border border-black/5 transition-all duration-700 group-hover:bg-white/80">
      <div className="absolute top-12 left-12 w-14 h-14 bg-black rounded-2xl flex items-center justify-center shadow-xl shadow-black/5">
        <i className={`fas ${icon} text-2xl text-white`}></i>
      </div>
      <div className="space-y-4">
        <h3 className="text-xl font-black uppercase tracking-tighter leading-none">{title}</h3>
        <div className="flex flex-wrap gap-2">
          {tags.map(t => (
            <span key={t} className="text-[8px] font-black uppercase tracking-widest px-2 py-0.5 border border-black/10 rounded-full text-black/40">{t}</span>
          ))}
        </div>
      </div>
    </div>
    <p className="text-[10px] text-black/40 font-bold uppercase leading-relaxed tracking-widest">
      {description}
    </p>
  </div>
);

const Benefits: React.FC = () => {
  return (
    <section id="benefits" className="py-32 relative">
      <div className="container mx-auto px-8">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-end gap-12">
          <div className="max-w-xl">
             <p className="text-[11px] font-black uppercase tracking-[0.5em] text-black/20 mb-4">Program Modules</p>
             <h2 className="text-6xl font-black tracking-tighter uppercase leading-none">WHAT WE <br /> OFFER</h2>
          </div>
          <p className="text-sm font-bold text-black/40 uppercase tracking-widest leading-relaxed max-w-sm">
            We bridge the gap between creative talent and digital performance. This is a rare opportunity to work closely with world-class experts.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <OpportunityCard 
            num="01"
            icon="fa-bolt"
            title="High Performance"
            tags={["Agile", "Direct Access", "Tech"]}
            description="Collaborate with a high-performance digital team. We value speed, efficiency, and breakthrough results."
          />
          <OpportunityCard 
            num="02"
            icon="fa-layer-group"
            title="Brand Strategy"
            tags={["Creative", "Growth", "Assets"]}
            description="Get involved in brand campaigns, product promotion, and content strategy with real marketing budgets."
          />
          <OpportunityCard 
            num="03"
            icon="fa-rocket"
            title="Growth Focus"
            tags={["Long-term", "Partnership", "Impact"]}
            description="We build partnerships with real impact. Our goal is to scale your voice alongside our digital ecosystem."
          />
        </div>

        <div className="mt-32 p-16 bg-white/20 border border-black/5 rounded-[3rem] flex flex-col md:flex-row justify-between items-center gap-12 reveal">
           <div className="flex gap-16">
              <div>
                <p className="text-5xl font-black tracking-tighter">50+</p>
                <p className="text-[9px] font-black text-black/30 uppercase tracking-[0.3em] mt-2">Global Campaigns</p>
              </div>
              <div>
                <p className="text-5xl font-black tracking-tighter">100M+</p>
                <p className="text-[9px] font-black text-black/30 uppercase tracking-[0.3em] mt-2">Monthly Reach</p>
              </div>
           </div>
           <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=400" 
              alt="Team" 
              className="w-full md:w-64 aspect-video object-cover rounded-2xl grayscale border border-black/5"
           />
        </div>
      </div>
    </section>
  );
};

export default Benefits;
