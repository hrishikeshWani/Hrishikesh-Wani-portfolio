import { personalInfo, stats } from '../data/portfolioData';
import { Award, Briefcase, GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="relative w-full py-24 md:py-36 px-6 md:px-12 z-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Subtle Section Header */}
        <div className="mb-12 md:mb-20">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-emerald-400 mb-3">
            01 / Professional Profile
          </p>
          <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-white tracking-tight">
            Who I Am
          </h2>
        </div>

        {/* Large Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Left Column: Big typography & story (Column Span: 7) */}
          <div className="lg:col-span-7 space-y-8">
            <h3 className="font-sans text-2xl md:text-3xl text-slate-100 font-medium leading-relaxed tracking-tight">
              I am an <span className="text-emerald-400">Information Technology student</span> at Shah and Anchor Kutchhi Engineering College (SAKEC), driven by a deep fascination for designing scalable web software and intelligent AI/ML pipelines.
            </h3>
            
            <div className="space-y-6 font-sans text-base text-slate-400 leading-relaxed max-w-2xl">
              <p>
                My educational journey has equipped me with a strong foundation in modern software engineering principles, algorithms, and full-stack environments. I actively seek out challenging problems where I can apply my technological skills to craft digital user-centered solutions.
              </p>
              <p>
                Whether it is managing complex databases, fine-tuning machine learning models, or polishing user interfaces with smooth motion dynamics, I treat code as a craft. I thrive in high-momentum development teams and love contributing to open-source systems.
              </p>
            </div>

            {/* Quick Education Details */}
            <div className="pt-6 border-t border-slate-900 flex flex-col md:flex-row gap-6 md:gap-12">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-200">Engineering College</h4>
                  <p className="font-sans text-xs text-slate-400 mt-1 max-w-[200px]">{personalInfo.college}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-emerald-400">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-sm text-slate-200">Academic Branch</h4>
                  <p className="font-sans text-xs text-slate-400 mt-1">Information Technology</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Stats Display (Column Span: 5) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-6 w-full">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="group relative p-8 rounded-2xl bg-slate-950/40 border border-slate-900 hover:border-emerald-500/20 shadow-md transition-all duration-500 hover:-translate-y-1 overflow-hidden"
              >
                {/* Micro glow badge behind text */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Stat value */}
                <span className="block font-sans font-black text-5xl md:text-6xl text-white tracking-tight mb-2 select-none group-hover:text-emerald-300 transition-colors">
                  {stat.value}
                </span>

                {/* Stat description */}
                <span className="block font-sans text-xs font-bold uppercase tracking-[0.15em] text-slate-500 group-hover:text-slate-300 transition-colors">
                  {stat.label}
                </span>

                {/* Glowing bottom line indicator */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-emerald-500 to-cyan-400 group-hover:w-full transition-all duration-500" />
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
