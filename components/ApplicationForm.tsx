
import React, { useState } from 'react';
import { NicheType } from '../types';

const ApplicationForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', platform: 'Instagram', handle: '', niche: NicheType.TECH, message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setSubmitted(true), 1200);
  };

  if (submitted) {
    return (
      <section id="apply" className="py-40 flex justify-center items-center reveal">
        <div className="text-center bg-white/60 p-24 rounded-[4rem] border border-black/5 shadow-2xl">
           <div className="text-[10px] font-black uppercase tracking-[0.6em] text-[#9bc8a2] mb-10">Application Active</div>
           <h2 className="text-6xl font-black uppercase tracking-tighter mb-6 leading-none text-black">MISSION <br /> INITIATED.</h2>
           <p className="text-black/30 text-[10px] font-bold uppercase tracking-[0.2em] max-w-sm mx-auto">Our partnership scouts have received your profile. We review high-performance creators daily. Expect a "Swift" response.</p>
        </div>
      </section>
    );
  }

  return (
    <section id="apply" className="py-40 relative reveal">
      <div className="container mx-auto px-8 max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-24">
          <div>
            <div className="inline-block px-5 py-1.5 border border-black/10 rounded-full text-[10px] font-black uppercase tracking-[0.4em] mb-14 text-black/40">
              Collaboration / Open Vault
            </div>
            <h2 className="text-7xl font-black tracking-tighter uppercase leading-[0.85] mb-12 text-black">
              START YOUR <br /> <span className="text-[#eb9c6f]">JOURNEY.</span>
            </h2>
            <p className="text-base font-bold text-black/40 uppercase tracking-widest leading-relaxed mb-16 max-w-md">
               We're looking for strong voices and creative visionaries. If you're ready to impact the digital world, we want to hear from you.
            </p>
            
            <div className="space-y-12">
               {[
                 { num: '01', title: 'Priority Access', text: 'Be the first to see our newest tech.' },
                 { num: '02', title: 'Profit Share', text: 'Competitive rates and performance bonuses.' },
                 { num: '03', title: 'Global Reach', text: 'Get featured on our flagship channels.' }
               ].map((item) => (
                 <div key={item.num} className="flex gap-8 group">
                    <span className="text-[11px] font-black opacity-20">{item.num}</span>
                    <div>
                       <h4 className="font-black uppercase tracking-[0.3em] text-xs mb-2 group-hover:text-[#eb9c6f] transition-colors">{item.title}</h4>
                       <p className="text-[10px] font-bold uppercase tracking-widest text-black/30">{item.text}</p>
                    </div>
                 </div>
               ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white/40 p-12 md:p-16 rounded-[4rem] border border-black/5 space-y-10 shadow-sm">
             <div className="grid md:grid-cols-2 gap-10">
                <input required placeholder="LEGAL IDENTITY" className="w-full bg-transparent border-b border-black/10 py-4 focus:border-black outline-none transition-all text-xs font-bold uppercase tracking-widest placeholder:text-black/10" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                <input required type="email" placeholder="EMAIL VECTOR" className="w-full bg-transparent border-b border-black/10 py-4 focus:border-black outline-none transition-all text-xs font-bold uppercase tracking-widest placeholder:text-black/10" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
             </div>

             <div className="grid md:grid-cols-2 gap-10">
                <select className="w-full bg-transparent border-b border-black/10 py-4 focus:border-black outline-none transition-all text-xs font-black uppercase tracking-widest appearance-none cursor-pointer" value={formData.platform} onChange={e => setFormData({...formData, platform: e.target.value})}>
                   <option>Instagram</option><option>TikTok</option><option>YouTube</option><option>X / Twitter</option>
                </select>
                <input required placeholder="CREATOR ID (@...)" className="w-full bg-transparent border-b border-black/10 py-4 focus:border-black outline-none transition-all text-xs font-bold uppercase tracking-widest placeholder:text-black/10" value={formData.handle} onChange={e => setFormData({...formData, handle: e.target.value})} />
             </div>

             <div className="space-y-4">
                <p className="text-[9px] font-black uppercase tracking-widest opacity-20 ml-1">Expertise Vertical</p>
                <div className="flex flex-wrap gap-3">
                   {Object.values(NicheType).map((n) => (
                     <button
                        key={n}
                        type="button"
                        onClick={() => setFormData({...formData, niche: n})}
                        className={`px-5 py-2.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${
                          formData.niche === n ? 'bg-black text-white' : 'border border-black/10 text-black/40 hover:border-black'
                        }`}
                     >
                       {n}
                     </button>
                   ))}
                </div>
             </div>

             <textarea placeholder="HOW WILL WE DISRUPT THE DIGITAL SPACE TOGETHER?" className="w-full bg-transparent border-b border-black/10 py-4 focus:border-black outline-none transition-all text-xs font-bold uppercase tracking-widest min-h-[140px] placeholder:text-black/10" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>

             <button type="submit" className="w-full py-6 bg-black text-white font-black uppercase tracking-[0.4em] text-[11px] rounded-full hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-black/10">
                Authorize Onboarding
             </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ApplicationForm;
