import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onNavClick: (sectionId: string) => void;
  activeSection: string;
}

export default function Navbar({ onNavClick, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Projects', id: 'projects' },
    { label: 'Certificates', id: 'certificates' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavClick(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled
          ? 'bg-[#030712]/70 backdrop-blur-xl border-[#10B981]/10 py-4 shadow-lg shadow-black/20'
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Initials Logo */}
        <button
          onClick={() => handleLinkClick('home')}
          className="group flex items-center gap-2 cursor-pointer focus:outline-none"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-slate-900 border border-slate-800 group-hover:border-emerald-500/50 transition-all duration-300">
            {/* Soft backdrop glow */}
            <div className="absolute inset-0 rounded-lg bg-emerald-500/5 opacity-0 group-hover:opacity-100 blur-sm transition-all duration-300" />
            <span className="font-mono text-base font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors">
              HW
            </span>
          </div>
          <span className="font-sans text-xs font-semibold tracking-[0.2em] text-slate-400 uppercase hidden sm:block group-hover:text-slate-200 transition-colors">
            PORTFOLIO
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`relative py-1 font-sans text-sm font-medium transition-colors duration-300 cursor-pointer focus:outline-none ${
                  isActive ? 'text-emerald-400' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
                {/* Elegant hover / active underline */}
                <span
                  className={`absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 hover:scale-x-100'
                  }`}
                  style={{ transformOrigin: 'left' }}
                />
              </button>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={() => handleLinkClick('contact')}
            className="group relative inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-slate-950 border border-slate-800 text-xs font-medium text-slate-300 hover:text-white hover:border-emerald-500/30 shadow-md shadow-black/10 transition-all duration-300 cursor-pointer focus:outline-none"
          >
            <span className="relative z-10">Get In Touch</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

        {/* Mobile Navigation Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg bg-slate-900/50 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer focus:outline-none"
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#030712]/95 backdrop-blur-2xl border-b border-[#10B981]/10 px-6 py-8 flex flex-col gap-6 shadow-2xl animate-[fadeIn_0.3s_ease]">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`py-2 text-left font-sans text-base font-semibold transition-colors ${
                    isActive ? 'text-emerald-400' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
          <button
            onClick={() => handleLinkClick('contact')}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-emerald-600/20 to-cyan-600/20 hover:from-emerald-600/30 hover:to-cyan-600/30 border border-emerald-500/20 text-sm font-semibold text-white transition-all duration-300 cursor-pointer"
          >
            <span>Let's Talk</span>
            <ArrowUpRight className="w-4 h-4 text-emerald-400" />
          </button>
        </div>
      )}
    </header>
  );
}
