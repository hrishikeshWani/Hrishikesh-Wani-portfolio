import React, { useState, useRef } from 'react';
import { ArrowDown, ArrowUpRight, Download, Send } from 'lucide-react';
import Typewriter from './Typewriter';
import { personalInfo, typewriterRoles } from '../data/portfolioData';

interface HeroProps {
  onContactClick: () => void;
  onExploreClick: () => void;
}

export default function Hero({ onContactClick, onExploreClick }: HeroProps) {
  // Magnetic button states
  const [btn1Coords, setBtn1Coords] = useState({ x: 0, y: 0 });
  const [btn2Coords, setBtn2Coords] = useState({ x: 0, y: 0 });

  const handleBtnMouseMove = (
    e: React.MouseEvent<HTMLButtonElement>,
    setCoords: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  ) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    // physical elastic scaling (30% pull)
    setCoords({ x: x * 0.3, y: y * 0.3 });
  };

  const handleBtnMouseLeave = (
    setCoords: React.Dispatch<React.SetStateAction<{ x: number; y: number }>>
  ) => {
    setCoords({ x: 0, y: 0 });
  };

  // Subtle floating code symbols config
  const floatingSymbols = [
    { text: '</>', top: '22%', left: '12%', delay: '0s', duration: '18s' },
    { text: '{}', top: '15%', left: '78%', delay: '2s', duration: '22s' },
    { text: '<>', top: '65%', left: '8%', delay: '4s', duration: '25s' },
    { text: '⚛', top: '78%', left: '82%', delay: '1s', duration: '20s' },
    { text: 'JS', top: '55%', left: '70%', delay: '5s', duration: '24s' },
    { text: 'React', top: '35%', left: '88%', delay: '3s', duration: '21s' },
  ];

  return (
    <section
      id="home"
      className="relative w-full min-h-screen flex flex-col justify-center items-center px-6 md:px-12 pt-24 overflow-hidden z-10"
    >
      {/* Slow-floating holographic code symbols (Opacity < 6%) */}
      {floatingSymbols.map((sym, idx) => (
        <div
          key={idx}
          className="absolute font-mono select-none pointer-events-none text-slate-500/5 hover:text-emerald-400/20 transition-colors duration-1000"
          style={{
            top: sym.top,
            left: sym.left,
            fontSize: 'max(2.5vw, 24px)',
            animation: `float ${sym.duration} ease-in-out infinite alternate`,
            animationDelay: sym.delay,
          }}
        >
          {sym.text}
        </div>
      ))}

      {/* Hero Content Container */}
      <div className="max-w-5xl mx-auto text-center flex flex-col items-center justify-center relative">
        {/* Humble greeting badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/60 border border-slate-800 backdrop-blur-sm mb-6 animate-[fadeIn_0.8s_ease]">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]" />
          <span className="font-sans text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Available for Opportunities
          </span>
        </div>

        {/* Big Editorial Heading - Around 100px desktop */}
        <h1 className="font-sans font-extrabold tracking-tight text-white leading-[1.05] mb-6 select-none max-w-4xl text-5xl sm:text-6xl md:text-8xl lg:text-[100px]">
          Hi, I'm <br className="sm:hidden" />
          <span className="text-white">Hrishikesh </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-300 drop-shadow-[0_0_15px_rgba(16,185,129,0.15)]">
            Wani
          </span>
        </h1>

        {/* Roles typewriter */}
        <div className="mb-8 flex items-center justify-center gap-2 h-10">
          <Typewriter words={typewriterRoles} />
        </div>

        {/* Soft, premium introduction */}
        <p className="font-sans text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed mb-12 select-none">
          {personalInfo.introduction}
        </p>

        {/* CTA Buttons - Magnetic with soft glow */}
        <div className="flex flex-col sm:flex-row items-center gap-5 justify-center w-full sm:w-auto">
          {/* Download Resume Button */}
          <button
            onMouseMove={(e) => handleBtnMouseMove(e, setBtn1Coords)}
            onMouseLeave={() => handleBtnMouseLeave(setBtn1Coords)}
            onClick={() => {
              // Simulate premium download response
              alert("Downloading Hrishikesh Wani's Resume (Simulation). For real-world implementations, this links to your actual PDF portfolio asset!");
            }}
            className="group relative w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-sans text-sm font-semibold tracking-wide shadow-lg shadow-emerald-950/20 hover:shadow-[0_0_25px_rgba(16,185,129,0.35)] transition-all duration-300 active:scale-[0.98] cursor-pointer focus:outline-none"
            style={{
              transform: `translate(${btn1Coords.x}px, ${btn1Coords.y}px)`,
              transition: btn1Coords.x === 0 ? 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)' : 'none',
            }}
          >
            <div className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex items-center justify-center gap-2">
              <Download className="w-4 h-4 text-emerald-100 group-hover:-translate-y-0.5 group-hover:translate-y-0 transition-transform" />
              <span>Download Resume</span>
            </div>
          </button>

          {/* Contact Me Button */}
          <button
            onMouseMove={(e) => handleBtnMouseMove(e, setBtn2Coords)}
            onMouseLeave={() => handleBtnMouseLeave(setBtn2Coords)}
            onClick={onContactClick}
            className="group relative w-full sm:w-auto px-8 py-4 rounded-full bg-slate-900 border border-slate-800 hover:border-emerald-500/30 text-slate-300 hover:text-white font-sans text-sm font-semibold tracking-wide transition-all duration-300 active:scale-[0.98] cursor-pointer focus:outline-none"
            style={{
              transform: `translate(${btn2Coords.x}px, ${btn2Coords.y}px)`,
              transition: btn2Coords.x === 0 ? 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)' : 'none',
            }}
          >
            {/* Ambient hover aura */}
            <div className="absolute inset-0 rounded-full bg-emerald-500/5 opacity-0 group-hover:opacity-100 blur-sm transition-opacity" />
            <div className="relative flex items-center justify-center gap-2">
              <Send className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:scale-110 transition-all" />
              <span>Contact Me</span>
            </div>
          </button>
        </div>
      </div>

      {/* Floating scroll indicator at bottom */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 select-none animate-[bounce_2s_infinite]">
        <button
          onClick={onExploreClick}
          className="flex flex-col items-center gap-2 cursor-pointer focus:outline-none text-slate-500 hover:text-emerald-400 transition-colors"
        >
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase">
            Scroll to Explore
          </span>
          <ArrowDown className="w-4 h-4 text-slate-600 hover:text-emerald-400 transition-colors" />
        </button>
      </div>
    </section>
  );
}
