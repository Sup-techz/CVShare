import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, CheckCircle2, ShieldCheck, Zap, ArrowDown } from 'lucide-react';

export default function SpatialHero({ onStartScratch, onStartUpdate }) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.min(1, Math.max(0, window.scrollY / (totalHeight || 1)));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Spatial CV cards floating metadata
  const cvCards = [
    { id: 'cv-a', name: 'Standard Software Dev CV', candidate: 'Jordan Lee', ats: '72%', opacity: 1 - scrollProgress * 1.5, scale: 0.85 + Math.sin(scrollProgress * Math.PI) * 0.1, rotateY: -25 + scrollProgress * 40, z: -200 },
    { id: 'cv-b', name: 'Marketing Analyst Resume', candidate: 'Elena Rostova', ats: '68%', opacity: 1 - scrollProgress * 1.8, scale: 0.9, rotateY: 20 - scrollProgress * 30, z: -150 },
    { id: 'cv-share', name: 'CVShare Spatial AI Resume', candidate: 'Alex V. Mercer', ats: '98%', opacity: 1, scale: 1 + scrollProgress * 0.2, rotateY: 0, z: 100, isSelected: true },
    { id: 'cv-d', name: 'Generic Operations CV', candidate: 'Marcus Vance', ats: '61%', opacity: 1 - scrollProgress * 1.6, scale: 0.85, rotateY: 30 - scrollProgress * 50, z: -220 },
    { id: 'cv-e', name: 'Finance Consultant CV', candidate: 'Sarah Chen', ats: '75%', opacity: 1 - scrollProgress * 1.7, scale: 0.8, rotateY: -35 + scrollProgress * 20, z: -280 }
  ];

  return (
    <section className="relative min-h-[140vh] pt-32 pb-20 overflow-hidden flex flex-col items-center justify-start text-center">
      {/* Background Refractive Lights */}
      <div className="orb-glow-cyan top-10 left-1/4 animate-pulse duration-1000" />
      <div className="orb-glow-purple top-32 right-1/4 animate-pulse duration-1000 delay-500" />
      <div className="absolute inset-0 spatial-grid opacity-40 pointer-events-none" />

      {/* Main Headline Text Switcher */}
      <div className="relative z-20 max-w-4xl px-4 mt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-6"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>FUTURISTIC SPATIAL RESUME ECOSYSTEM</span>
        </motion.div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-white via-slate-100 to-slate-400 leading-[1.1] min-h-[140px] flex items-center justify-center">
          {scrollProgress < 0.25 ? (
            <motion.span key="text-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              Thousands of resumes compete for attention.
            </motion.span>
          ) : (
            <motion.span key="text-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-gradient-to-r from-cyan-300 via-indigo-200 to-purple-300 bg-clip-text text-transparent">
              Make yours impossible to overlook.
            </motion.span>
          )}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto font-normal">
          CVShare uses spatial computing AI, document intelligence OCR, and semantic ATS optimization to engineer job-winning resumes in seconds.
        </p>
      </div>

      {/* 3D Floating Resume Ecosystem Scene */}
      <div className="relative w-full max-w-6xl h-[620px] mt-8 flex items-center justify-center perspective-1500 z-10">
        {cvCards.map((card, index) => {
          const isSelected = card.isSelected;
          return (
            <motion.div
              key={card.id}
              style={{
                opacity: Math.max(0, card.opacity),
                transform: `translate3d(${isSelected ? 0 : (index - 2) * 220 * (1 - scrollProgress)}px, ${isSelected ? 0 : Math.sin(index + scrollProgress * 3) * 30}px, ${card.z}px) rotateY(${card.rotateY}deg) scale(${card.scale})`
              }}
              transition={{ type: "spring", stiffness: 60, damping: 15 }}
              className={`absolute w-72 sm:w-80 h-[440px] rounded-2xl p-6 transition-all duration-700 preserve-3d cursor-pointer ${
                isSelected
                  ? 'glass-card-interactive border-2 border-cyan-400/80 shadow-[0_0_50px_rgba(6,182,212,0.35)] z-30'
                  : 'glass-panel opacity-60 hover:opacity-90 blur-[0.5px]'
              }`}
            >
              {/* Card Glass Reflection Line */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

              {/* Resume Header Tag */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
                <div className="text-left">
                  <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">Candidate</span>
                  <h4 className="text-sm font-bold text-white">{card.candidate}</h4>
                </div>
                <div className={`px-2.5 py-1 rounded-full text-xs font-bold font-mono ${
                  isSelected ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-slate-800 text-slate-400'
                }`}>
                  ATS {card.ats}
                </div>
              </div>

              {/* Resume Body Mockup */}
              <div className="space-y-3 text-left">
                <div className="h-3 bg-white/20 rounded w-3/4 animate-pulse" />
                <div className="h-2 bg-white/10 rounded w-full" />
                <div className="h-2 bg-white/10 rounded w-5/6" />

                <div className="pt-3 border-t border-white/10 space-y-2">
                  <div className="text-[11px] font-semibold text-slate-300">Key Expertise</div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-slate-300">Spatial UI</span>
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-slate-300">React 18</span>
                    <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[10px] text-slate-300">AI / LLM</span>
                  </div>
                </div>

                <div className="pt-2 space-y-1.5">
                  <div className="h-2 bg-cyan-400/30 rounded w-full" />
                  <div className="h-2 bg-cyan-400/20 rounded w-4/5" />
                  <div className="h-2 bg-purple-400/20 rounded w-2/3" />
                </div>
              </div>

              {/* Selected Badge */}
              {isSelected && (
                <div className="absolute bottom-4 left-4 right-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-xl border border-cyan-400/40 flex items-center justify-center gap-2 text-xs font-semibold text-cyan-200">
                  <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
                  CVShare AI Selected CV
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Scroll Down Indicator */}
      <div className="relative z-20 mt-4 flex flex-col items-center gap-2 text-slate-500 text-xs font-mono animate-bounce">
        <span>SCROLL TO EXPLORE HR WORKFLOW</span>
        <ArrowDown className="w-4 h-4 text-cyan-400" />
      </div>
    </section>
  );
}
