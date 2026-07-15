import { useState, useEffect } from 'react';
import AuroraBackground from './components/AuroraBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import About from './components/About';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Hackathons from './components/Hackathons';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Multi-intersection observer to automatically highlight current visible navbar item
  useEffect(() => {
    const sections = ['home', 'about', 'projects', 'certificates', 'contact'];
    
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          // Trigger when the element fills 40% of the viewport from the top
          rootMargin: '-25% 0px -55% 0px',
        }
      );
      observer.observe(el);
      return { el, observer };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const handleNavClick = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-[#f8fafc] selection:bg-emerald-500/20 selection:text-emerald-300">
      {/* 1. Immersive Animated Aurora & Starry Sky Background */}
      <AuroraBackground />

      {/* 2. Fixed Transparent Blur Navbar */}
      <Navbar onNavClick={handleNavClick} activeSection={activeSection} />

      {/* Main Content Stream */}
      <main className="relative w-full">
        {/* Hero Landing Stage */}
        <Hero 
          onContactClick={() => handleNavClick('contact')} 
          onExploreClick={() => handleNavClick('about')} 
        />

        {/* Infinite Tech Marquee */}
        <TechMarquee />

        {/* About Section - Editorial Details & Stats */}
        <div id="about" className="scroll-mt-20">
          <About />
        </div>

        {/* Featured Projects Section */}
        <div id="projects" className="scroll-mt-20">
          <Projects />
        </div>

        {/* Certificates & Credentials Panel */}
        <div id="certificates" className="scroll-mt-20">
          <Certificates />
        </div>

        {/* Hackathons Arena Timeline */}
        <div id="hackathons" className="scroll-mt-20">
          <Hackathons />
        </div>

        {/* Collaboration Form & Direct Contacts */}
        <div id="contact" className="scroll-mt-20">
          <Contact />
        </div>
      </main>

      {/* 3. Footer Segment */}
      <Footer />
    </div>
  );
}
