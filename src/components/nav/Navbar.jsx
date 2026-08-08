import React, { useState } from 'react';
import { Sparkles, FileText, LayoutTemplate, HelpCircle, Shield, ArrowRight, Lock } from 'lucide-react';

export default function Navbar({ currentView, setCurrentView, isAdmin, setIsAdmin, openAdminLogin }) {
  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-6xl">
      <div className="glass-panel rounded-full px-5 py-3 flex items-center justify-between shadow-2xl border border-white/10 backdrop-blur-xl">
        {/* Brand Logo */}
        <button
          onClick={() => setCurrentView('landing')}
          className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-cyan-500 via-indigo-500 to-purple-600 p-[1.5px] shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full bg-[#090b14] rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-cyan-400 group-hover:rotate-12 transition-transform duration-300" />
            </div>
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-white flex items-center gap-1">
              CVShare
              <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Spatial AI</span>
            </span>
          </div>
        </button>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/[0.03] px-3 py-1.5 rounded-full border border-white/5">
          <button
            onClick={() => setCurrentView('landing')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              currentView === 'landing' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Home
          </button>
          <button
            onClick={() => setCurrentView('create-scratch')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              currentView === 'create-scratch' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Build From Scratch
          </button>
          <button
            onClick={() => setCurrentView('create-update')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              currentView === 'create-update' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : 'text-slate-400 hover:text-white'
            }`}
          >
            Update Existing CV
          </button>
          <button
            onClick={() => setCurrentView('templates')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              currentView === 'templates' ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Templates
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {/* Admin Toggle Discrete Button */}
          <button
            onClick={openAdminLogin}
            title="Admin Portal Access"
            className="p-2 rounded-full text-slate-500 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors cursor-pointer border border-transparent hover:border-cyan-500/20"
          >
            <Lock className="w-4 h-4" />
          </button>

          <button
            onClick={() => setCurrentView('create-scratch')}
            className="glass-button px-4 py-2 rounded-full text-xs font-semibold text-white flex items-center gap-2 group cursor-pointer"
          >
            Create My CV
            <ArrowRight className="w-3.5 h-3.5 text-cyan-300 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </header>
  );
}
