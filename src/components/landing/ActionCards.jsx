import React from 'react';
import { motion } from 'framer-motion';
import { FilePlus, FileUp, Sparkles, ArrowRight, CheckCircle } from 'lucide-react';

export default function ActionCards({ onStartScratch, onStartUpdate }) {
  return (
    <section className="relative py-28 px-4 max-w-5xl mx-auto text-center z-20">
      <div className="mb-14">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20">
          CHOOSE YOUR PATH
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
          How would you like to build your CV?
        </h2>
        <p className="mt-3 text-slate-400 text-base max-w-xl mx-auto">
          Select an entry mode. You can edit, optimize, and switch templates freely at any stage.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {/* OPTION 1: Build From Scratch */}
        <motion.div
          whileHover={{ y: -8, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          onClick={onStartScratch}
          className="glass-card-interactive rounded-3xl p-8 sm:p-10 border border-cyan-500/30 text-left relative cursor-pointer group flex flex-col justify-between overflow-hidden"
        >
          {/* Animated Light Sweep */}
          <div className="absolute -top-24 -left-24 w-48 h-48 bg-cyan-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

          <div>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500/30 to-blue-600/30 border border-cyan-400/40 flex items-center justify-center text-cyan-300 mb-6 shadow-xl shadow-cyan-500/20 group-hover:scale-110 transition-transform">
              <FilePlus className="w-8 h-8" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              OPTION 01
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              Build From Scratch
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Create a new, opportunity-ready CV using AI guidance. Tailor it specifically to a target job description or screenshot.
            </p>

            <ul className="space-y-2 text-xs text-slate-400 mb-8">
              <li className="flex items-center gap-2 text-slate-300">
                <CheckCircle className="w-4 h-4 text-cyan-400" /> Guided 9-step progressive wizard
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <CheckCircle className="w-4 h-4 text-cyan-400" /> Target job posting OCR & matching
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <CheckCircle className="w-4 h-4 text-cyan-400" /> AI Bullet Generator on all fields
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-cyan-400 font-bold text-sm">
            <span>Start Blank Canvas</span>
            <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center group-hover:translate-x-2 transition-transform">
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </motion.div>

        {/* OPTION 2: Update Existing CV */}
        <motion.div
          whileHover={{ y: -8, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          onClick={onStartUpdate}
          className="glass-card-interactive rounded-3xl p-8 sm:p-10 border border-purple-500/30 text-left relative cursor-pointer group flex flex-col justify-between overflow-hidden"
        >
          {/* Animated Light Sweep */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-purple-500/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />

          <div>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-500/30 to-pink-600/30 border border-purple-400/40 flex items-center justify-center text-purple-300 mb-6 shadow-xl shadow-purple-500/20 group-hover:scale-110 transition-transform">
              <FileUp className="w-8 h-8" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-mono mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              OPTION 02
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              Update Existing CV
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Upload your existing CV (PDF/DOCX) and let AI improve formatting, extract certificates via OCR, and boost ATS score.
            </p>

            <ul className="space-y-2 text-xs text-slate-400 mb-8">
              <li className="flex items-center gap-2 text-slate-300">
                <CheckCircle className="w-4 h-4 text-purple-400" /> Interactive section-click visual editor
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <CheckCircle className="w-4 h-4 text-purple-400" /> Certificate & Marksheet OCR Import
              </li>
              <li className="flex items-center gap-2 text-slate-300">
                <CheckCircle className="w-4 h-4 text-purple-400" /> Circular ATS Score & AI polish dashboard
              </li>
            </ul>
          </div>

          <div className="pt-6 border-t border-white/10 flex items-center justify-between text-purple-400 font-bold text-sm">
            <span>Upload Existing Document</span>
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center group-hover:translate-x-2 transition-transform">
              <ArrowRight className="w-5 h-5" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
