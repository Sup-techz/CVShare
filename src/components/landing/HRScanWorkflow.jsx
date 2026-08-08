import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Check, Sparkles, User, FileText, Layout, Award, Cpu } from 'lucide-react';

export default function HRScanWorkflow() {
  const [activeStep, setActiveStep] = useState(0);
  const [atsCount, setAtsCount] = useState(0);
  const [isShortlisted, setIsShortlisted] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        const next = (prev + 1) % 4;
        if (next === 3) {
          setIsShortlisted(true);
        } else {
          setIsShortlisted(false);
        }
        return next;
      });
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (activeStep >= 2) {
      let count = 0;
      const timer = setInterval(() => {
        count += 3;
        if (count >= 96) {
          setAtsCount(96);
          clearInterval(timer);
        } else {
          setAtsCount(count);
        }
      }, 40);
      return () => clearInterval(timer);
    } else {
      setAtsCount(0);
    }
  }, [activeStep]);

  const steps = [
    { label: 'Candidate', icon: User, desc: 'Applicant Profile Submitted' },
    { label: 'Resume Dispatch', icon: FileText, desc: 'CVShare Vector File' },
    { label: 'HR Dashboard Scan', icon: Cpu, desc: 'Semantic ATS Engine' },
    { label: 'Shortlist Confirmed', icon: Award, desc: 'Instant Interview Invite' }
  ];

  return (
    <section className="relative py-24 px-4 overflow-hidden max-w-6xl mx-auto">
      {/* Glow background */}
      <div className="orb-glow-purple top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Title */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
          AUTOMATED RECRUITMENT SIMULATION
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight">
          How HR Systems Analyze Your CV
        </h2>
        <p className="mt-3 text-slate-400 text-base">
          Watch how CVShare's spatial optimization passes corporate ATS screening algorithms and lands on top of executive HR shortlists.
        </p>
      </div>

      {/* Progress Workflow Tracker */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index <= activeStep;
          return (
            <div
              key={step.label}
              className={`p-4 rounded-2xl border transition-all duration-500 ${
                isActive
                  ? 'glass-panel border-cyan-500/50 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.15)]'
                  : 'bg-white/[0.02] border-white/5 opacity-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm ${
                  isActive ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/30' : 'bg-slate-800 text-slate-400'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <div className="text-xs font-mono text-cyan-400">STAGE 0{index + 1}</div>
                  <div className="text-sm font-bold text-white">{step.label}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Floating HR Interface Container */}
      <div className="relative glass-card-interactive rounded-3xl p-6 sm:p-10 border border-white/15 overflow-hidden">
        {/* Scanning Laser */}
        {activeStep === 2 && <div className="laser-line" />}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Applicant CV Preview Card */}
          <div className="lg:col-span-5 relative">
            <div className="glass-panel rounded-2xl p-6 border border-white/10 text-left relative overflow-hidden bg-slate-950/80 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Alex V. Mercer</h3>
                  <p className="text-xs text-cyan-400 font-mono">Senior AI & Spatial Engineer</p>
                </div>
                <div className="px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-mono font-bold">
                  VERIFIED CV
                </div>
              </div>

              {/* Sample Body */}
              <div className="space-y-3 text-xs text-slate-300">
                <p className="line-clamp-2 text-slate-400">
                  Architected high-throughput WebGL and React 18 applications serving 1.2M+ active users with 99.99% reliability.
                </p>

                <div className="pt-2 border-t border-white/10">
                  <div className="text-[10px] font-mono text-slate-400 mb-1.5 uppercase">Detected Stack & Match</div>
                  <div className="flex flex-wrap gap-1.5">
                    {['React 18', 'Three.js', 'Python', 'ATS Optimization', 'System Architecture'].map((skill) => (
                      <span key={skill} className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-[10px]">
                        ✓ {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Corporate HR Dashboard Metrics */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-slate-400 uppercase">Enterprise Recruitment Portal</span>
                <h4 className="text-xl font-bold text-white flex items-center gap-2">
                  HR Candidate Screening Suite
                </h4>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono">
                System Status: Active
              </span>
            </div>

            {/* Metric Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-xs font-mono text-slate-400 mb-1">ATS Semantic Score</div>
                <div className="text-3xl font-extrabold text-cyan-400 font-mono flex items-baseline gap-1">
                  {atsCount}<span className="text-sm font-normal text-slate-400">/100</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300" style={{ width: `${atsCount}%` }} />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/10">
                <div className="text-xs font-mono text-slate-400 mb-1">Job Requirement Fit</div>
                <div className="text-3xl font-extrabold text-purple-400 font-mono">
                  98.4%
                </div>
                <div className="text-[11px] text-slate-400 mt-1">High Keyword Relevance</div>
              </div>
            </div>

            {/* Shortlisted Confirmation Banner */}
            <div className={`p-4 rounded-2xl border transition-all duration-500 flex items-center justify-between ${
              activeStep === 3
                ? 'bg-gradient-to-r from-emerald-500/20 via-cyan-500/20 to-purple-500/20 border-emerald-400/60 shadow-[0_0_30px_rgba(16,185,129,0.3)]'
                : 'bg-white/[0.02] border-white/5 opacity-40'
            }`}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <div>
                  <div className="text-xs font-mono text-emerald-400 font-bold uppercase tracking-wider">Candidate Status</div>
                  <div className="text-lg font-black text-white tracking-wide">SHORTLISTED</div>
                </div>
              </div>
              <div className="hidden sm:block text-right">
                <div className="text-xs text-slate-300 font-mono">HR Action: Scheduled</div>
                <div className="text-[11px] text-emerald-300 font-medium">Top 1% Candidate Queue</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
