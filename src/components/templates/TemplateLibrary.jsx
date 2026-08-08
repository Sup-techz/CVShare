import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutTemplate, Check, Sparkles, ShieldCheck, ArrowRight } from 'lucide-react';
import TemplateVisualPreview from './TemplateVisualPreview';
import { TEMPLATES_CATALOG } from '../../data/initialData';

export default function TemplateLibrary({ activeTemplate, setActiveTemplate, onSelectTemplate }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'ATS Friendly', 'Minimal', 'Tech', 'Executive', 'Creative', 'Academic'];

  const filteredTemplates = selectedCategory === 'All'
    ? TEMPLATES_CATALOG
    : TEMPLATES_CATALOG.filter((t) => t.category === selectedCategory);

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 max-w-6xl mx-auto text-left">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
          TEMPLATE CATALOGUE
        </span>
        <h1 className="text-4xl font-extrabold text-white mt-3">Professional Resume Templates</h1>
        <p className="text-sm text-slate-400 mt-2">
          Every template is crafted for maximum ATS readability, clean spatial layout, and executive aesthetic appeal.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/30'
                : 'bg-white/5 border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Template Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTemplates.map((tpl) => {
          const isSelected = activeTemplate === tpl.id;
          return (
            <motion.div
              key={tpl.id}
              whileHover={{ y: -6 }}
              className={`glass-card-interactive rounded-3xl p-6 border text-left flex flex-col justify-between transition-all ${
                isSelected
                  ? 'border-cyan-400 bg-cyan-950/20 shadow-[0_0_30px_rgba(6,182,212,0.25)]'
                  : 'border-white/10 opacity-85 hover:opacity-100'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                    {tpl.category}
                  </span>
                  <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> {tpl.atsCompatibility}% ATS Score
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{tpl.name}</h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-4">{tpl.description}</p>

                {/* High-Fidelity Visual Preview Mockup */}
                <div className="mb-6">
                  <TemplateVisualPreview templateId={tpl.id} accentColor={tpl.accentColor} />
                </div>
              </div>

              <button
                onClick={() => {
                  setActiveTemplate(tpl.id);
                  onSelectTemplate(tpl.id);
                }}
                className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                  isSelected
                    ? 'bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/30'
                    : 'glass-button text-white'
                }`}
              >
                {isSelected ? (
                  <>
                    <Check className="w-4 h-4" /> Selected Template
                  </>
                ) : (
                  <>
                    Use This Template <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
