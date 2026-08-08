import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/nav/Navbar';
import SpatialHero from './components/landing/SpatialHero';
import HRScanWorkflow from './components/landing/HRScanWorkflow';
import SpatialFeatures from './components/landing/SpatialFeatures';
import ActionCards from './components/landing/ActionCards';
import UpdateWorkflow from './components/editor/UpdateWorkflow';
import ScratchWorkflow from './components/editor/ScratchWorkflow';
import TemplateLibrary from './components/templates/TemplateLibrary';
import DownloadScreen from './components/export/DownloadScreen';
import AdminPortal from './components/admin/AdminPortal';
import ErrorBoundary from './components/common/ErrorBoundary';
import { INITIAL_CV_DATA } from './data/initialData';
import { saveCv, loadLatestCv } from './services/supabaseService';

// Generate or restore a persistent session ID for CV save/load
function getSessionId() {
  let id = localStorage.getItem('cvshare_session_id');
  if (!id) {
    id = 'sess_' + crypto.randomUUID();
    localStorage.setItem('cvshare_session_id', id);
  }
  return id;
}

const SESSION_ID = getSessionId();

export default function App() {
  const [currentView, setCurrentView] = useState('landing');
  const [cvData, setCvData] = useState(INITIAL_CV_DATA);
  const [activeTemplate, setActiveTemplate] = useState('ats-friendly');
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [userRole, setUserRole] = useState('USER');
  const [saveStatus, setSaveStatus] = useState('idle'); // 'idle' | 'saving' | 'saved' | 'error'
  const saveTimer = useRef(null);

  // ── Load last saved CV from Supabase on mount ──────────────────────────────
  useEffect(() => {
    loadLatestCv(SESSION_ID).then((saved) => {
      if (saved?.cv_data) {
        setCvData(saved.cv_data);
        if (saved.template_id) setActiveTemplate(saved.template_id);
      }
    });
  }, []);

  // ── Auto-save CV to Supabase (debounced 2s after last change) ─────────────
  useEffect(() => {
    if (currentView === 'landing') return; // Don't trigger save on landing page
    clearTimeout(saveTimer.current);
    setSaveStatus('saving');
    saveTimer.current = setTimeout(async () => {
      try {
        await saveCv(SESSION_ID, cvData, activeTemplate);
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 2500);
      } catch {
        setSaveStatus('error');
        setTimeout(() => setSaveStatus('idle'), 3000);
      }
    }, 2000);
    return () => clearTimeout(saveTimer.current);
  }, [cvData, activeTemplate]);

  // ── Save status badge ──────────────────────────────────────────────────────
  const SaveBadge = () => {
    if (saveStatus === 'idle') return null;
    const states = {
      saving: { text: 'Saving...', cls: 'text-slate-400 border-white/10' },
      saved:  { text: '✓ Saved to Cloud', cls: 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5' },
      error:  { text: '⚠ Save failed', cls: 'text-rose-400 border-rose-500/30 bg-rose-500/5' },
    };
    const s = states[saveStatus];
    return (
      <div className={`fixed bottom-5 right-5 z-40 px-4 py-2 rounded-xl border text-xs font-mono font-semibold transition-all ${s.cls}`}>
        {s.text}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#06070b] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {/* Top Announcement Bar */}
      <div className="bg-gradient-to-r from-cyan-950 via-purple-950 to-slate-950 text-cyan-300 text-[11px] font-mono py-1.5 px-4 text-center border-b border-white/5 flex items-center justify-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
        🚀 CVShare v2.5 Spatial AI Engine Live — Document Intelligence OCR & Semantic ATS Analyzer Active
      </div>

      {/* Floating Spatial Header Navbar */}
      <Navbar
        currentView={currentView}
        setCurrentView={setCurrentView}
        isAdmin={isAdminOpen}
        setIsAdmin={setIsAdminOpen}
        openAdminLogin={() => setIsAdminOpen(true)}
      />

      {/* Main View Router wrapped in Error Boundary */}
      <main>
        <ErrorBoundary>
          {currentView === 'landing' && (
            <>
              <SpatialHero
                onStartScratch={() => setCurrentView('create-scratch')}
                onStartUpdate={() => setCurrentView('create-update')}
              />
              <HRScanWorkflow />
              <SpatialFeatures />
              <ActionCards
                onStartScratch={() => setCurrentView('create-scratch')}
                onStartUpdate={() => setCurrentView('create-update')}
              />
            </>
          )}

          {currentView === 'create-update' && (
            <UpdateWorkflow
              cvData={cvData}
              setCvData={setCvData}
              activeTemplate={activeTemplate}
              setActiveTemplate={setActiveTemplate}
              onProceedToDownload={() => setCurrentView('download')}
            />
          )}

          {currentView === 'create-scratch' && (
            <ScratchWorkflow
              cvData={cvData}
              setCvData={setCvData}
              activeTemplate={activeTemplate}
              setActiveTemplate={setActiveTemplate}
              onProceedToDownload={() => setCurrentView('download')}
            />
          )}

          {currentView === 'templates' && (
            <TemplateLibrary
              activeTemplate={activeTemplate}
              setActiveTemplate={setActiveTemplate}
              onSelectTemplate={() => setCurrentView('create-update')}
            />
          )}

          {currentView === 'download' && (
            <DownloadScreen
              cvData={cvData}
              activeTemplate={activeTemplate}
              onBackToEdit={() => setCurrentView('create-scratch')}
            />
          )}
        </ErrorBoundary>
      </main>

      {/* Cloud Save Status Badge */}
      <SaveBadge />

      {/* Admin Portal Modal */}
      <AdminPortal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        userRole={userRole}
        setUserRole={setUserRole}
      />

      {/* Spatial Footer */}
      <footer className="border-t border-white/10 py-10 px-4 text-center text-xs text-slate-500 font-mono space-y-2 mt-20">
        <div>CVShare — Spatial AI Resume Platform © 2026. All rights reserved.</div>
        <div className="text-[11px] text-slate-600">Built with Liquid Glass UI, Framer Motion, and Semantic Vector ATS Matching.</div>
      </footer>
    </div>
  );
}
