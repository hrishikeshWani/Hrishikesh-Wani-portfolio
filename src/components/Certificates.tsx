import { Award, ShieldAlert, Sparkles } from 'lucide-react';

export default function Certificates() {
  const placeholders = [
    {
      id: "cert-1",
      topic: "Full Stack Development Mastery",
      issuer: "Major Learning Institution",
    },
    {
      id: "cert-2",
      topic: "Advanced AI & Deep Learning Systems",
      issuer: "AWS / Google Cloud Certification Path",
    }
  ];

  return (
    <section id="certificates" className="relative w-full py-24 md:py-36 px-6 md:px-12 z-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-emerald-400 mb-3">
            03 / Accreditations
          </p>
          <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-white tracking-tight">
            Certificates
          </h2>
        </div>

        {/* Info statement & Cards grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Description Column (Column Span: 5) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex p-3 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 text-emerald-400 mb-2">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            
            <h3 className="font-sans font-extrabold text-2xl md:text-3xl text-white tracking-tight leading-snug">
              Continuous Learning & Professional Growth
            </h3>
            
            <p className="font-sans text-slate-400 text-sm md:text-base leading-relaxed">
              Currently completing industry-recognized certifications in Full Stack Development, Artificial Intelligence, and Cloud Technologies.
            </p>
            
            <p className="font-sans text-xs text-slate-500 leading-relaxed border-l-2 border-slate-800 pl-4">
              These credentials validate specialized expertise in modern runtime deployments, model quantization, and reactive frontend frameworks.
            </p>
          </div>

          {/* Right Block: 2 Elegant Glass Placeholder Cards (Column Span: 7) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {placeholders.map((ph, idx) => (
              <div
                key={ph.id}
                className="group relative p-8 rounded-2xl bg-gradient-to-b from-slate-950 to-[#08111F]/30 border border-dashed border-slate-800 hover:border-emerald-500/20 transition-all duration-500 flex flex-col justify-between min-h-[260px] overflow-hidden"
              >
                {/* Glowing aura */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Top card segment: Badge and Coming Soon */}
                <div className="flex items-center justify-between relative z-10">
                  <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 group-hover:text-emerald-400 group-hover:border-emerald-500/30 transition-all">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.15)]">
                    Coming Soon
                  </span>
                </div>

                {/* Bottom card segment: Title details */}
                <div className="relative z-10 mt-12">
                  <span className="block font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-1.5">
                    PATHWAY_0{idx + 1}
                  </span>
                  <h4 className="font-sans font-bold text-base md:text-lg text-slate-200 group-hover:text-white transition-colors">
                    {ph.topic}
                  </h4>
                  <p className="font-sans text-xs text-slate-400 mt-2">
                    Under study • Verified Issuer
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
