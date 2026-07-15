import React, { useState } from 'react';
import { Github, Linkedin, Mail, Send, CheckCircle, Loader2, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all fields.");
      return;
    }

    setFormStatus('sending');

    // Simulate premium API call with micro timeout
    setTimeout(() => {
      setFormStatus('success');
      setFormData({ name: '', email: '', message: '' });

      // Reset to idle after a while
      setTimeout(() => {
        setFormStatus('idle');
      }, 5000);
    }, 1800);
  };

  return (
    <section id="contact" className="relative w-full py-24 md:py-36 px-6 md:px-12 z-20">
      <div className="max-w-7xl mx-auto">
        
        {/* Editorial Title */}
        <div className="max-w-4xl mb-16 md:mb-24">
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-emerald-400 mb-3">
            05 / Collaboration
          </p>
          <h2 className="font-sans font-extrabold text-4xl md:text-6xl lg:text-7xl text-white tracking-tight leading-[1.1]">
            Let's Build Something <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Amazing Together.
            </span>
          </h2>
        </div>

        {/* Contact Layout: Split grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Left Block: Social connections, direct email, metadata (Column Span: 5) */}
          <div className="lg:col-span-5 space-y-8">
            <p className="font-sans text-slate-400 text-base md:text-lg leading-relaxed max-w-md">
              Have an exciting project, a role opening, or just want to chat about Full Stack Development or AI? Drop me a line, and let's turn ideas into functional reality.
            </p>

            {/* Direct Email Link Card */}
            <a
              href={`mailto:${personalInfo.email}`}
              className="group flex items-center gap-4 p-5 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-emerald-500/20 transition-all duration-300"
            >
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-all">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-mono text-[10px] text-slate-500 uppercase tracking-wider">
                  Direct Correspondence
                </span>
                <span className="block font-sans text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">
                  {personalInfo.email}
                </span>
              </div>
            </a>

            {/* Social Links Panel */}
            <div className="space-y-4">
              <span className="block font-mono text-[10px] text-slate-500 uppercase tracking-[0.2em]">
                FIND ME ON THE NETWORK
              </span>
              <div className="flex flex-wrap gap-4">
                {/* GitHub link */}
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/30 text-slate-300 hover:text-white transition-all cursor-pointer"
                >
                  <Github className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                  <span className="font-sans text-xs font-semibold">GitHub</span>
                  <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                </a>

                {/* LinkedIn link */}
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-emerald-500/30 text-slate-300 hover:text-white transition-all cursor-pointer"
                >
                  <Linkedin className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
                  <span className="font-sans text-xs font-semibold">LinkedIn</span>
                  <ArrowRight className="w-3 h-3 text-slate-600 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Block: Minimalist Contact Form (Column Span: 7) */}
          <div className="lg:col-span-7">
            <div className="relative p-8 md:p-10 rounded-3xl bg-slate-950/20 border border-slate-900/60 backdrop-blur-sm shadow-xl">
              
              {formStatus === 'success' ? (
                /* Premium Success state */
                <div className="flex flex-col items-center justify-center py-12 text-center animate-[fadeIn_0.5s_ease]">
                  <div className="p-4 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                    <CheckCircle className="w-10 h-10 animate-bounce" />
                  </div>
                  <h3 className="font-sans font-bold text-2xl text-white tracking-tight mb-2">
                    Transmission Dispatched
                  </h3>
                  <p className="font-sans text-slate-400 text-sm max-w-sm leading-relaxed">
                    Thank you, Hrishikesh will receive your message and respond directly to your email address soon.
                  </p>
                </div>
              ) : (
                /* Input form */
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name Input */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="block font-sans text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-5 py-4 rounded-xl bg-slate-900/60 border border-slate-800 text-white text-sm placeholder-slate-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 focus:outline-none transition-all duration-300"
                        disabled={formStatus === 'sending'}
                      />
                    </div>

                    {/* Email Input */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="block font-sans text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        placeholder="john@example.com"
                        className="w-full px-5 py-4 rounded-xl bg-slate-900/60 border border-slate-800 text-white text-sm placeholder-slate-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 focus:outline-none transition-all duration-300"
                        disabled={formStatus === 'sending'}
                      />
                    </div>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="block font-sans text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Message details
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      placeholder="Describe your project goals or inquiries..."
                      className="w-full px-5 py-4 rounded-xl bg-slate-900/60 border border-slate-800 text-white text-sm placeholder-slate-600 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10 focus:outline-none transition-all duration-300 resize-none"
                      disabled={formStatus === 'sending'}
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="group relative w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-sans text-sm font-semibold tracking-wide hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all duration-300 active:scale-[0.99] disabled:opacity-50 cursor-pointer focus:outline-none"
                  >
                    {formStatus === 'sending' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-emerald-100" />
                        <span>Sending Transmission...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-emerald-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
