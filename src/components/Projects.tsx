import { useState } from 'react';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="relative w-full py-24 md:py-36 px-6 md:px-12 z-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-xs tracking-[0.3em] uppercase text-emerald-400 mb-3">
              02 / Featured Work
            </p>
            <h2 className="font-sans font-bold text-4xl md:text-5xl lg:text-6xl text-white tracking-tight">
              Selected Projects
            </h2>
          </div>
          <p className="font-sans text-sm text-slate-400 max-w-sm leading-relaxed">
            A curated showcase of applications built with high-fidelity design standards, robust backends, and optimal clean code.
          </p>
        </div>

        {/* Large Editorial Alternating Stack */}
        <div className="space-y-24 md:space-y-36">
          {projects.map((project, index) => {
            const isHovered = hoveredIndex === index;
            const isEven = index % 2 === 0;

            return (
              <div
                key={project.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`flex flex-col ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } gap-10 lg:gap-16 items-center`}
              >
                {/* Project Image Panel - Zoom, Glow, and Lift (Column Span 1/2) */}
                <div className="w-full lg:w-1/2 group/image relative">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block overflow-hidden rounded-2xl border border-slate-900 bg-slate-950/60 aspect-[4/3] relative cursor-pointer group"
                  >
                    {/* Glowing backlight effect */}
                    <div
                      className={`absolute inset-0 bg-[#10B981]/15 blur-[50px] rounded-2xl transition-opacity duration-700 pointer-events-none ${
                        isHovered ? 'opacity-100' : 'opacity-0'
                      }`}
                    />

                    {/* Image */}
                    <img
                      src={project.imageUrl}
                      alt={project.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transform transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />

                    {/* Dark gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                      <div className="flex items-center gap-2 text-emerald-400 text-sm font-medium">
                        <span>View Project Code</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </a>
                </div>

                {/* Project Info Panel (Column Span 1/2) */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  {/* Project Number */}
                  <span className="font-mono text-xs font-semibold text-emerald-400/60 tracking-wider mb-2">
                    PROJECT_0{index + 1}
                  </span>

                  {/* Project Name */}
                  <h3 className="font-sans text-3xl md:text-4xl text-white font-bold tracking-tight mb-4 group-hover:text-emerald-300 transition-colors">
                    {project.name}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-slate-400 text-base leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Technology Badges */}
                  <div className="flex flex-wrap gap-2.5 mb-8">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-sans text-xs font-medium px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300 backdrop-blur-sm shadow-inner"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-4">
                    {/* GitHub Button */}
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group/btn relative inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-emerald-500/30 transition-all cursor-pointer focus:outline-none"
                    >
                      <Github className="w-4 h-4 text-slate-500 group-hover/btn:text-emerald-400 transition-colors" />
                      <span className="font-sans text-xs font-semibold tracking-wide">Source Code</span>
                    </a>

                    {/* Live Demo Button */}
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="group/btn relative inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600/10 to-teal-600/10 hover:from-emerald-600/20 hover:to-teal-600/20 border border-emerald-500/20 text-emerald-400 hover:text-white transition-all cursor-pointer focus:outline-none"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span className="font-sans text-xs font-semibold tracking-wide">Live Preview</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
