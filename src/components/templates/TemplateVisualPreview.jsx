import React from 'react';

export default function TemplateVisualPreview({ templateId, accentColor = '#06b6d4' }) {
  if (templateId === 'ats-friendly') {
    return (
      <div className="w-full h-44 rounded-xl bg-white text-slate-900 p-3.5 border border-slate-300 shadow-inner flex flex-col justify-between overflow-hidden text-left font-sans select-none pointer-events-none">
        <div className="border-b-2 border-sky-600 pb-2 space-y-1">
          <div className="h-3 w-2/5 bg-slate-900 rounded-sm font-bold" />
          <div className="h-1.5 w-1/3 bg-sky-700 rounded-sm" />
          <div className="flex gap-2 pt-0.5">
            <div className="h-1 w-12 bg-slate-400 rounded-sm" />
            <div className="h-1 w-12 bg-slate-400 rounded-sm" />
          </div>
        </div>
        <div className="space-y-1.5 py-1">
          <div className="text-[8px] font-bold text-sky-800 tracking-wider uppercase border-b border-slate-200 pb-0.5">Professional Experience</div>
          <div className="h-2 w-3/4 bg-slate-800 rounded-sm" />
          <div className="h-1.5 w-full bg-slate-300 rounded-sm" />
          <div className="h-1.5 w-5/6 bg-slate-300 rounded-sm" />
        </div>
        <div className="space-y-1 pt-1 border-t border-slate-200">
          <div className="text-[8px] font-bold text-sky-800 tracking-wider uppercase">Key Skills</div>
          <div className="flex gap-1">
            <span className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[7px] text-slate-700">React</span>
            <span className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[7px] text-slate-700">TypeScript</span>
            <span className="px-1.5 py-0.5 bg-slate-100 border border-slate-300 rounded text-[7px] text-slate-700">ATS 99%</span>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'futuristic-tech') {
    return (
      <div className="w-full h-44 rounded-xl bg-slate-950 text-slate-100 p-3.5 border border-cyan-500/40 shadow-inner flex flex-col justify-between overflow-hidden text-left font-mono select-none pointer-events-none relative">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500" />
        <div className="border-b border-cyan-500/30 pb-2 space-y-1 pt-1">
          <div className="h-3 w-1/2 bg-cyan-400 rounded-sm" />
          <div className="h-1.5 w-2/5 bg-purple-400 rounded-sm" />
        </div>
        <div className="space-y-1.5 py-1">
          <div className="text-[8px] text-cyan-400 font-bold uppercase tracking-widest">// SYSTEM_EXPERIENCE</div>
          <div className="h-2 w-4/5 bg-slate-200 rounded-sm" />
          <div className="h-1.5 w-full bg-slate-700 rounded-sm" />
          <div className="h-1.5 w-2/3 bg-slate-700 rounded-sm" />
        </div>
        <div className="space-y-1 pt-1 border-t border-cyan-500/30">
          <div className="text-[8px] text-purple-400 font-bold uppercase">// TECH_STACK</div>
          <div className="flex gap-1">
            <span className="px-1.5 py-0.5 bg-cyan-500/20 border border-cyan-500/40 rounded text-[7px] text-cyan-300">WebGL</span>
            <span className="px-1.5 py-0.5 bg-purple-500/20 border border-purple-500/40 rounded text-[7px] text-purple-300">Three.js</span>
            <span className="px-1.5 py-0.5 bg-cyan-500/20 border border-cyan-500/40 rounded text-[7px] text-cyan-300">Python</span>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'executive-suite') {
    return (
      <div className="w-full h-44 rounded-xl bg-slate-900 text-slate-100 p-3.5 border border-purple-400/40 shadow-inner flex flex-col justify-between overflow-hidden text-left font-serif select-none pointer-events-none">
        <div className="bg-gradient-to-r from-purple-900/60 to-slate-900 p-2 rounded-lg border-l-4 border-purple-400 mb-1">
          <div className="h-3 w-1/2 bg-white rounded-sm font-bold" />
          <div className="h-1.5 w-1/3 bg-purple-300 rounded-sm mt-1" />
        </div>
        <div className="space-y-1.5 py-1">
          <div className="text-[8px] font-mono text-purple-300 uppercase tracking-widest border-b border-purple-400/30 pb-0.5">Executive Leadership</div>
          <div className="h-2 w-3/4 bg-slate-200 rounded-sm" />
          <div className="h-1.5 w-full bg-slate-500 rounded-sm" />
          <div className="h-1.5 w-4/5 bg-slate-500 rounded-sm" />
        </div>
        <div className="pt-1 border-t border-purple-400/30">
          <div className="flex justify-between items-center text-[8px] font-mono text-slate-300">
            <span>Direct Reports: 45+</span>
            <span className="text-purple-300 font-bold">P&L: $12M</span>
          </div>
        </div>
      </div>
    );
  }

  if (templateId === 'creative-glass') {
    return (
      <div className="w-full h-44 rounded-xl bg-gradient-to-br from-pink-950/40 via-slate-950 to-purple-950/40 p-3.5 border border-pink-500/40 shadow-inner flex flex-col justify-between overflow-hidden text-left select-none pointer-events-none">
        <div className="flex justify-between items-start border-b border-pink-500/30 pb-2">
          <div>
            <div className="h-3.5 w-24 bg-gradient-to-r from-pink-400 to-purple-400 rounded-sm" />
            <div className="h-1.5 w-16 bg-pink-300 rounded-sm mt-1" />
          </div>
          <div className="w-6 h-6 rounded-full bg-pink-500/20 border border-pink-400/50" />
        </div>
        <div className="space-y-1.5 py-1">
          <div className="text-[8px] font-bold text-pink-300 uppercase tracking-wider">Portfolio Showcase</div>
          <div className="h-2 w-4/5 bg-slate-200 rounded-sm" />
          <div className="h-1.5 w-full bg-slate-600 rounded-sm" />
        </div>
        <div className="flex gap-1 pt-1 border-t border-pink-500/30">
          <span className="px-1.5 py-0.5 bg-pink-500/20 border border-pink-400/40 rounded text-[7px] text-pink-200">Figma 3D</span>
          <span className="px-1.5 py-0.5 bg-purple-500/20 border border-purple-400/40 rounded text-[7px] text-purple-200">Motion</span>
        </div>
      </div>
    );
  }

  if (templateId === 'academic-scholar') {
    return (
      <div className="w-full h-44 rounded-xl bg-white text-slate-900 p-3.5 border border-emerald-300 shadow-inner flex flex-col justify-between overflow-hidden text-left font-serif select-none pointer-events-none">
        <div className="border-b border-emerald-600 pb-1 text-center">
          <div className="h-3 w-1/2 bg-slate-900 rounded-sm mx-auto" />
          <div className="h-1.5 w-1/3 bg-emerald-700 rounded-sm mx-auto mt-1" />
        </div>
        <div className="space-y-1.5 py-1">
          <div className="text-[8px] font-bold text-emerald-800 uppercase border-b border-slate-200 pb-0.5">Research & Publications</div>
          <div className="h-2 w-5/6 bg-slate-800 rounded-sm" />
          <div className="h-1.5 w-full bg-slate-400 rounded-sm" />
        </div>
        <div className="pt-1 border-t border-slate-200">
          <div className="text-[8px] font-bold text-emerald-800">Stanford University • Magna Cum Laude</div>
        </div>
      </div>
    );
  }

  // Default Spatial Minimalist preview
  return (
    <div className="w-full h-44 rounded-xl bg-slate-900 text-slate-100 p-3.5 border border-sky-400/40 shadow-inner flex flex-col justify-between overflow-hidden text-left select-none pointer-events-none">
      <div className="border-b border-sky-400/30 pb-2 space-y-1">
        <div className="h-3 w-1/2 bg-sky-300 rounded-sm font-bold" />
        <div className="h-1.5 w-1/3 bg-slate-400 rounded-sm" />
      </div>
      <div className="space-y-1.5 py-1">
        <div className="text-[8px] font-bold text-sky-400 uppercase tracking-wider">Experience</div>
        <div className="h-2 w-3/4 bg-slate-200 rounded-sm" />
        <div className="h-1.5 w-full bg-slate-600 rounded-sm" />
        <div className="h-1.5 w-5/6 bg-slate-600 rounded-sm" />
      </div>
      <div className="space-y-1 pt-1 border-t border-sky-400/30">
        <div className="text-[8px] font-bold text-sky-400 uppercase">Skills</div>
        <div className="flex gap-1">
          <span className="px-1.5 py-0.5 bg-sky-500/20 border border-sky-400/40 rounded text-[7px] text-sky-200">React</span>
          <span className="px-1.5 py-0.5 bg-sky-500/20 border border-sky-400/40 rounded text-[7px] text-sky-200">Node</span>
        </div>
      </div>
    </div>
  );
}
