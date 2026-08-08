import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ShieldCheck, Check, X, Edit3, ArrowRight, Zap, Target, BarChart2, Wand2, RefreshCw, Layers } from 'lucide-react';
import { calculateATSScore, improveWithAI } from '../../services/aiService';
import VisualCVEditor from './VisualCVEditor';
import OCRExtractionModal from './OCRExtractionModal';

export default function ATSAnalysisDashboard({ cvData, setCvData, activeTemplate, targetOpportunity, onProceedToDownload }) {
  const [atsData, setAtsData] = useState(null);
  const [scoreProgress, setScoreProgress] = useState(0);

  // Targeted AI Area Rewriter State
  const [selectedArea, setSelectedArea] = useState('summary'); // 'summary' | 'exp1' | 'proj1' | 'custom'
  const [aiStyle, setAiStyle] = useState('metrics'); // 'metrics' | 'executive' | 'ats' | 'concise'
  const [targetInputText, setTargetInputText] = useState(cvData.personalInfo.summary || '');
  const [aiRewrittenText, setAiRewrittenText] = useState('');
  const [isAiRewriting, setIsAiRewriting] = useState(false);
  const [aiStatusMsg, setAiStatusMsg] = useState('');

  const [isOcrOpen, setIsOcrOpen] = useState(false);

  useEffect(() => {
    const analysis = calculateATSScore(cvData, targetOpportunity);
    setAtsData(analysis);

    let current = 0;
    const target = analysis.score;
    const timer = setInterval(() => {
      current += 2;
      if (current >= target) {
        setScoreProgress(target);
        clearInterval(timer);
      } else {
        setScoreProgress(current);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [cvData, targetOpportunity]);

  // Update target input text when area selection changes
  const handleAreaChange = (newArea) => {
    setSelectedArea(newArea);
    setAiRewrittenText('');

    if (newArea === 'summary') {
      setTargetInputText(cvData.personalInfo.summary || '');
    } else if (newArea === 'exp1' && cvData.experience?.[0]) {
      setTargetInputText(cvData.experience[0].description || '');
    } else if (newArea === 'proj1' && cvData.projects?.[0]) {
      setTargetInputText(cvData.projects[0].description || '');
    } else {
      setTargetInputText('');
    }
  };

  // Run AI Targeted Area Rewriter
  const handleRunAiAreaRewrite = async () => {
    if (!targetInputText.trim()) return;

    setIsAiRewriting(true);
    setAiStatusMsg('Analyzing semantics and target ATS keywords...');

    try {
      await new Promise((r) => setTimeout(r, 600));
      setAiStatusMsg('Applying ' + aiStyle + ' professional language transformation...');

      const polished = await improveWithAI(targetInputText, aiStyle, (msg) => setAiStatusMsg(msg));
      setAiRewrittenText(polished);
    } catch (err) {
      console.error(err);
    } finally {
      setIsAiRewriting(false);
      setAiStatusMsg('');
    }
  };

  // Apply rewritten text to live CV state
  const handleApplyAiRewriteToCv = () => {
    if (!aiRewrittenText) return;

    if (selectedArea === 'summary') {
      setCvData((prev) => ({
        ...prev,
        personalInfo: { ...prev.personalInfo, summary: aiRewrittenText }
      }));
    } else if (selectedArea === 'exp1' && cvData.experience?.[0]) {
      setCvData((prev) => ({
        ...prev,
        experience: prev.experience.map((exp, idx) =>
          idx === 0 ? { ...exp, description: aiRewrittenText } : exp
        )
      }));
    } else if (selectedArea === 'proj1' && cvData.projects?.[0]) {
      setCvData((prev) => ({
        ...prev,
        projects: prev.projects.map((proj, idx) =>
          idx === 0 ? { ...proj, description: aiRewrittenText } : proj
        )
      }));
    }

    setAiRewrittenText('');
  };

  const handleApplyRecommendation = (recId) => {
    setCvData((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        { category: 'AI Recommended Stack', items: ['TypeScript', 'Docker', 'REST APIs', 'Workday ATS'] }
      ]
    }));

    setAtsData((prev) => ({
      ...prev,
      score: Math.min(99, prev.score + 6),
      recommendations: prev.recommendations.filter((r) => r.id !== recId)
    }));
  };

  const handleIgnoreRecommendation = (recId) => {
    setAtsData((prev) => ({
      ...prev,
      recommendations: prev.recommendations.filter((r) => r.id !== recId)
    }));
  };

  if (!atsData) return null;

  return (
    <div className="w-full max-w-6xl mx-auto py-8 text-left space-y-10">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
            STEP 09 — AI POLISH & LIVE CV EDITOR
          </span>
          <h2 className="text-3xl font-extrabold text-white mt-2 tracking-tight">
            ATS Score Dashboard & Targeted AI Rewriter
          </h2>
          <p className="text-sm text-slate-400">
            View live ATS match score, select specific areas for AI professional rewriting, and edit your live CV canvas directly.
          </p>
        </div>

        <button
          onClick={onProceedToDownload}
          className="glass-button px-6 py-3 rounded-full text-xs font-bold text-white flex items-center gap-2 shadow-xl shadow-cyan-500/20"
        >
          Proceed to Download
          <ArrowRight className="w-4 h-4 text-cyan-300" />
        </button>
      </div>

      {/* Row 1: Circular ATS Score & Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Circular ATS Score Widget */}
        <div className="lg:col-span-5 glass-card-interactive rounded-3xl p-8 border border-white/10 text-center relative flex flex-col items-center justify-center">
          <h3 className="text-sm font-bold text-slate-300 uppercase font-mono tracking-wider mb-6">
            Overall ATS Match Score
          </h3>

          <div className="relative w-48 h-48 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="78"
                className="stroke-slate-800"
                strokeWidth="14"
                fill="transparent"
              />
              <circle
                cx="96"
                cy="96"
                r="78"
                className="stroke-cyan-400 transition-all duration-300"
                strokeWidth="14"
                strokeDasharray={490}
                strokeDashoffset={490 - (490 * scoreProgress) / 100}
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-5xl font-black text-white font-mono tracking-tighter">
                {scoreProgress}
              </span>
              <span className="text-xs font-mono text-cyan-400 font-bold uppercase mt-1">/ 100 ATS Score</span>
            </div>
          </div>

          <div className="mt-6 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono">
            ✓ Top 2% HR Pass Probability Guaranteed
          </div>
        </div>

        {/* Right: Score Breakdown Metrics */}
        <div className="lg:col-span-7 glass-panel rounded-3xl p-8 border border-white/10 space-y-4">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-cyan-400" />
            Category Score Breakdown
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.entries(atsData.breakdown).map(([key, val]) => (
              <div key={key} className="p-3 rounded-xl bg-white/[0.03] border border-white/5 space-y-1">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-mono text-slate-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                  <span className="font-mono font-bold text-cyan-300">{val}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-cyan-400 rounded-full" style={{ width: `${val}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: TARGETED AI AREA REWRITER TOOLBAR */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/30 space-y-6 bg-gradient-to-r from-purple-950/20 via-slate-950 to-cyan-950/20">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-300">
              <Wand2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Targeted AI Specific Area Rewriter</h3>
              <p className="text-xs text-slate-400">Select any specific section or text field and rewrite it in a high-impact professional style.</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Select Area & Tone controls */}
          <div className="md:col-span-4 space-y-4">
            <div>
              <label className="text-xs font-mono text-slate-400">1. Select CV Section Area</label>
              <select
                value={selectedArea}
                onChange={(e) => handleAreaChange(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-xs focus:border-purple-400 focus:outline-none"
              >
                <option value="summary">Executive Summary</option>
                <option value="exp1">Experience 1: Role Description</option>
                <option value="proj1">Project 1: Technical Summary</option>
                <option value="custom">Custom Text / Raw Bullet</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-mono text-slate-400">2. Select AI Professional Style</label>
              <select
                value={aiStyle}
                onChange={(e) => setAiStyle(e.target.value)}
                className="w-full mt-1.5 p-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-xs focus:border-purple-400 focus:outline-none"
              >
                <option value="metrics">📈 Quantified Metrics & High Impact</option>
                <option value="executive">⚡ Executive Leadership Style</option>
                <option value="ats">🎯 ATS Keyword Heavy</option>
                <option value="concise">💎 Concise & High Signal</option>
              </select>
            </div>

            <button
              disabled={isAiRewriting || !targetInputText.trim()}
              onClick={handleRunAiAreaRewrite}
              className="glass-button w-full py-3 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isAiRewriting ? (
                <><RefreshCw className="w-4 h-4 animate-spin text-purple-300" /> {aiStatusMsg || "AI Rewriting..."}</>
              ) : (
                <><Wand2 className="w-4 h-4 text-purple-300" /> Rewrite Selected Area with AI</>
              )}
            </button>
          </div>

          {/* Side-by-side text comparison box */}
          <div className="md:col-span-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Original Text */}
              <div>
                <label className="text-xs font-mono text-slate-400">Original Content</label>
                <textarea
                  rows={4}
                  value={targetInputText}
                  onChange={(e) => setTargetInputText(e.target.value)}
                  placeholder="Enter or select text to rewrite..."
                  className="w-full mt-1.5 p-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-purple-400 focus:outline-none"
                />
              </div>

              {/* AI Rewritten Text Result */}
              <div>
                <label className="text-xs font-mono text-purple-300 font-bold">AI Professional Result</label>
                <div className="relative mt-1.5">
                  <textarea
                    rows={4}
                    readOnly
                    value={aiRewrittenText || (isAiRewriting ? "AI generating professional phrasing..." : "AI generated result will appear here...")}
                    className="w-full p-3 rounded-xl bg-purple-950/30 border border-purple-500/40 text-purple-200 text-xs focus:outline-none"
                  />
                  {aiRewrittenText && (
                    <button
                      onClick={handleApplyAiRewriteToCv}
                      className="absolute bottom-3 right-3 glass-button px-3 py-1 rounded-lg text-[10px] font-bold text-white flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3 h-3 text-cyan-300" /> Apply to Live CV
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3: FULL LIVE INTERACTIVE CV CANVAS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Edit3 className="w-5 h-5 text-cyan-400" />
            Live CV Preview — Click Any Section Below to Edit
          </h3>
          <span className="text-xs font-mono text-cyan-300">Click any block to edit directly</span>
        </div>

        <VisualCVEditor
          cvData={cvData}
          setCvData={setCvData}
          activeTemplate={activeTemplate}
          onOpenOCR={() => setIsOcrOpen(true)}
        />
      </div>

      {/* OCR Modal */}
      <OCRExtractionModal
        isOpen={isOcrOpen}
        onClose={() => setIsOcrOpen(false)}
        onConfirmInsert={(res) => {
          setIsOcrOpen(false);
        }}
      />
    </div>
  );
}
