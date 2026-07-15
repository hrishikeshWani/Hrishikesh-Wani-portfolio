import { Github, Linkedin, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const currentYear = 2026; // Static 2026 as requested in prompt: "© 2026 Hrishikesh Wani"

  return (
    <footer className="relative w-full py-12 px-6 md:px-12 z-20 border-t border-slate-900/50 bg-slate-950/40 overflow-hidden">
      
      {/* Small Aurora Glow background in footer */}
      <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-96 h-32 bg-gradient-to-t from-emerald-500/10 via-cyan-500/5 to-transparent blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Left: Brand copyright */}
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 text-slate-400">
            <Terminal className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-center md:text-left">
            <span className="block font-sans text-xs font-semibold text-slate-300">
              © {currentYear} Hrishikesh Wani
            </span>
            <span className="block font-mono text-[9px] text-slate-500 uppercase tracking-widest mt-0.5">
              Designed & Developed by Hrishikesh Wani
            </span>
          </div>
        </div>

        {/* Right: Social quicklinks */}
        <div className="flex items-center gap-4">
          {/* GitHub link */}
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/20 transition-all cursor-pointer"
            aria-label="View Hrishikesh's GitHub repository"
          >
            <Github className="w-4 h-4" />
          </a>

          {/* LinkedIn link */}
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-slate-900/60 border border-slate-800 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/20 transition-all cursor-pointer"
            aria-label="Connect with Hrishikesh on LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
        </div>

      </div>
    </footer>
  );
}
