import { techStack } from '../data/portfolioData';

export default function TechMarquee() {
  // Duplicate the list multiple times to ensure seamless infinite looping scroll
  const marqueeItems = [...techStack, ...techStack, ...techStack, ...techStack];

  return (
    <div className="relative w-full py-10 bg-slate-950/20 border-y border-slate-900/50 backdrop-blur-sm z-20 overflow-hidden">
      {/* Editorial subtle heading */}
      <div className="max-w-7xl mx-auto px-6 mb-4 text-center">
        <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-slate-500">
          Selected Technology Stack & Tools
        </p>
      </div>

      {/* Marquee Wrapper with side fading masks */}
      <div className="relative w-full flex overflow-x-hidden">
        {/* Left gradient mask */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#030712] to-transparent z-10 pointer-events-none" />
        {/* Right gradient mask */}
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#030712] to-transparent z-10 pointer-events-none" />

        {/* Scrolling Track */}
        <div className="flex gap-16 items-center shrink-0 min-w-full animate-[marquee_25s_linear_infinite] hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing py-2">
          {marqueeItems.map((tech, index) => (
            <div
              key={`${tech.name}-${index}`}
              className="flex items-center gap-3 select-none filter grayscale hover:grayscale-0 opacity-40 hover:opacity-100 transition-all duration-300 group"
            >
              {/* Minimal geometric icon placeholder with name */}
              <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 group-hover:text-emerald-400 group-hover:border-emerald-500/20 transition-all">
                <span className="font-mono text-xs font-bold tracking-tighter">
                  {tech.logo.slice(0, 2)}
                </span>
              </div>
              <span className="font-sans text-sm font-semibold tracking-wide text-slate-300 group-hover:text-white transition-colors">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
