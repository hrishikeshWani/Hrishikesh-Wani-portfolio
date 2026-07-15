import { Calendar, CheckCircle2, Circle } from 'lucide-react';
import { hackathons } from '../data/portfolioData';

export default function Hackathons() {
  return (
    <section id="hackathons" className="relative w-full py-24 md:py-36 px-6 md:px-12 z-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-emerald-400 mb-3">
            04 / Competitive Arenas
          </p>
          <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-white tracking-tight">
            Hackathons
          </h2>
        </div>

        {/* Minimal Timeline */}
        <div className="max-w-4xl mx-auto relative pl-6 md:pl-10 border-l border-slate-900 space-y-16">
          {hackathons.map((hack, index) => {
            const isCompleted = hack.status === 'completed';

            return (
              <div key={hack.id} className="relative group">
                
                {/* Timeline Glowing Node */}
                <div className="absolute -left-[31px] md:-left-[47px] top-1.5 flex items-center justify-center">
                  <div
                    className={`w-4 h-4 rounded-full border-2 bg-slate-950 transition-all duration-500 flex items-center justify-center ${
                      isCompleted
                        ? 'border-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)] group-hover:scale-125'
                        : 'border-slate-700'
                    }`}
                  >
                    {isCompleted && (
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    )}
                  </div>
                </div>

                {/* Date / Label */}
                <div className="flex items-center gap-2.5 mb-2">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span className="font-mono text-xs font-semibold text-slate-400">
                    {hack.date}
                  </span>
                  
                  {/* Status Badge */}
                  <span
                    className={`font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded ${
                      isCompleted
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-slate-900 text-slate-500 border border-slate-800'
                    }`}
                  >
                    {isCompleted ? 'Completed' : 'Coming Soon'}
                  </span>
                </div>

                {/* Content Card */}
                <div className="p-6 md:p-8 rounded-2xl bg-slate-950/20 border border-slate-900/50 hover:border-emerald-500/10 transition-all duration-300">
                  <span className="block font-mono text-[10px] text-slate-600 uppercase tracking-widest mb-1.5">
                    EVENT_0{index + 1}
                  </span>
                  <h3 className="font-sans font-bold text-xl md:text-2xl text-slate-100 group-hover:text-white transition-colors">
                    {hack.title}
                  </h3>
                  <p className="font-sans text-sm md:text-base text-slate-400 mt-3 leading-relaxed max-w-3xl">
                    {hack.description}
                  </p>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
