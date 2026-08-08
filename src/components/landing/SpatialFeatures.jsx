import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ScanText, Target, FileCheck, Layers, Cpu, Zap, Download } from 'lucide-react';

export default function SpatialFeatures() {
  const features = [
    { title: 'Build From Scratch', desc: 'Guided spatial AI wizard for opportunity-ready resumes.', icon: Sparkles },
    { title: 'Update Existing CV', desc: 'Upload PDF/DOCX and let AI elevate your bullets.', icon: FileCheck },
    { title: 'OCR Document Intelligence', desc: 'Extract info automatically from certificates & internship letters.', icon: ScanText },
    { title: 'ATS Semantic Optimization', desc: 'Real-time score matching against corporate keywords.', icon: Target },
    { title: 'Opportunity-Specific Resumes', desc: 'Paste job desc or upload job posting screenshot.', icon: Cpu },
    { title: '8+ Professional Templates', desc: 'ATS Friendly, Tech, Minimalist, Creative, Executive.', icon: Layers },
    { title: 'Instant Multi-Format Export', desc: 'High-res vector PDF, raw ATS text, or shareable link.', icon: Download },
    { title: 'AI Writing Assistant', desc: 'One-click bullet quantification and language polishing.', icon: Zap }
  ];

  return (
    <section className="relative py-20 px-4 max-w-6xl mx-auto text-center">
      <div className="mb-14">
        <span className="text-xs font-mono uppercase tracking-widest text-purple-400 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
          SPATIAL CAPABILITIES
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
          Engineered for Modern Careers
        </h2>
        <p className="mt-3 text-slate-400 text-base max-w-2xl mx-auto">
          Every tool you need to surpass HR algorithms and present a compelling, professional story.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-cyan-500/40 transition-all group text-left relative overflow-hidden"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
