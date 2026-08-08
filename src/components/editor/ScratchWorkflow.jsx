import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Wand2, Check, ArrowRight, ArrowLeft, Target, FileText, Cpu, LayoutTemplate, ShieldCheck } from 'lucide-react';
import { improveWithAI, parseOpportunityPosting } from '../../services/aiService';
import OCRExtractionModal from './OCRExtractionModal';
import ATSAnalysisDashboard from './ATSAnalysisDashboard';
import TemplateVisualPreview from '../templates/TemplateVisualPreview';
import { TEMPLATES_CATALOG } from '../../data/initialData';

export default function ScratchWorkflow({ cvData, setCvData, activeTemplate, setActiveTemplate, onProceedToDownload }) {
  const [targetType, setTargetType] = useState('opportunity'); // 'general' | 'opportunity'
  const [jobText, setJobText] = useState('');
  const [jobScreenshot, setJobScreenshot] = useState(null);
  const [opportunityData, setOpportunityData] = useState(null);
  const [isParsingPosting, setIsParsingPosting] = useState(false);

  const [activeStep, setActiveStep] = useState(1); // 1: Target, 2: Choose Template, 3: Personal, 4: Education, 5: Experience, 6: Projects, 7: Skills, 8: Certs, 9: AI Polish
  const [aiLoadingField, setAiLoadingField] = useState(null);
  const [isOcrOpen, setIsOcrOpen] = useState(false);

  const wizardSteps = [
    { num: 1, title: 'Opportunity Target' },
    { num: 2, title: 'Choose Template' },
    { num: 3, title: 'Personal Info' },
    { num: 4, title: 'Education' },
    { num: 5, title: 'Experience' },
    { num: 6, title: 'Projects' },
    { num: 7, title: 'Skills Matrix' },
    { num: 8, title: 'Certifications & Awards' },
    { num: 9, title: 'AI Polish & Download' }
  ];

  // Parse Job Description or Screenshot with AI OCR
  const handleParseJobPosting = async () => {
    setIsParsingPosting(true);
    try {
      const parsed = await parseOpportunityPosting(jobText || jobScreenshot);
      setOpportunityData(parsed);
    } catch (e) {
      console.error(e);
    } finally {
      setIsParsingPosting(false);
    }
  };

  // AI improve helper for specific input fields
  const handleImproveField = async (fieldKey, currentValue) => {
    setAiLoadingField(fieldKey);
    try {
      const improved = await improveWithAI(currentValue, fieldKey);
      setCvData((prev) => ({
        ...prev,
        personalInfo: {
          ...prev.personalInfo,
          [fieldKey]: improved
        }
      }));
    } catch (e) {
      console.error(e);
    } finally {
      setAiLoadingField(null);
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 max-w-5xl mx-auto text-left">
      {/* Progressive Step Bar */}
      <div className="glass-panel p-3.5 rounded-full border border-white/10 mb-8 flex items-center justify-between overflow-x-auto shadow-xl">
        {wizardSteps.map((step) => {
          const isActive = activeStep === step.num;
          const isDone = activeStep > step.num;
          return (
            <button
              key={step.num}
              onClick={() => setActiveStep(step.num)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono font-bold shrink-0 transition-all cursor-pointer ${
                isActive
                  ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/30'
                  : isDone
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <span>{isDone ? '✓' : `0${step.num}`}</span>
              <span className="hidden md:inline font-sans">{step.title}</span>
            </button>
          );
        })}
      </div>

      {/* STEP 1: OPPORTUNITY TARGETING */}
      {activeStep === 1 && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
              STEP 01 — OPPORTUNITY STRATEGY
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-2">Target Opportunity Selection</h2>
            <p className="text-sm text-slate-400">Optimize specifically for a target job posting or create a versatile general CV.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <div
              onClick={() => setTargetType('opportunity')}
              className={`glass-panel p-6 rounded-3xl border cursor-pointer transition-all ${
                targetType === 'opportunity' ? 'border-cyan-400 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.2)]' : 'border-white/10 opacity-70'
              }`}
            >
              <Target className="w-8 h-8 text-cyan-400 mb-3" />
              <h3 className="text-lg font-bold text-white">Target Specific Job Posting</h3>
              <p className="text-xs text-slate-400 mt-1">Paste job description or upload screenshot for AI keyphrases.</p>
            </div>

            <div
              onClick={() => setTargetType('general')}
              className={`glass-panel p-6 rounded-3xl border cursor-pointer transition-all ${
                targetType === 'general' ? 'border-cyan-400 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.2)]' : 'border-white/10 opacity-70'
              }`}
            >
              <FileText className="w-8 h-8 text-purple-400 mb-3" />
              <h3 className="text-lg font-bold text-white">Create General CV</h3>
              <p className="text-xs text-slate-400 mt-1">Build a versatile multi-purpose resume tailored for industry roles.</p>
            </div>
          </div>

          {targetType === 'opportunity' && (
            <div className="glass-panel p-6 rounded-3xl border border-white/10 max-w-3xl mx-auto space-y-4">
              <h4 className="text-sm font-bold text-white">Paste Job / Internship Description</h4>
              <textarea
                rows={3}
                value={jobText}
                onChange={(e) => setJobText(e.target.value)}
                placeholder="Paste requirements, responsibilities, or job posting text here..."
                className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-cyan-400 focus:outline-none"
              />
              <button
                disabled={isParsingPosting || !jobText}
                onClick={handleParseJobPosting}
                className="glass-button px-5 py-2 rounded-xl text-xs font-semibold text-white flex items-center gap-2"
              >
                <Cpu className="w-4 h-4 text-cyan-300" />
                {isParsingPosting ? "Parsing Opportunity..." : "Extract Target Requirements"}
              </button>
            </div>
          )}

          <div className="text-center pt-4">
            <button
              onClick={() => setActiveStep(2)}
              className="glass-button px-8 py-3.5 rounded-full text-sm font-bold text-white inline-flex items-center gap-2 shadow-xl shadow-cyan-500/20"
            >
              Next: Step 2 Choose Template
              <ArrowRight className="w-4 h-4 text-cyan-300" />
            </button>
          </div>
        </motion.div>
      )}

      {/* STEP 2: CHOOSE TEMPLATE WITH REALISTIC VISUAL PREVIEWS */}
      {activeStep === 2 && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
              STEP 02 — VISUAL TEMPLATE CATALOGUE
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-2">Select Resume Layout Design</h2>
            <p className="text-sm text-slate-400">Preview the exact visual layout style before entering your personal information.</p>
          </div>

          {/* TEMPLATES CAROUSEL GRID WITH VISUAL MOCKUPS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEMPLATES_CATALOG.map((tpl) => {
              const isSelected = activeTemplate === tpl.id;
              return (
                <div
                  key={tpl.id}
                  onClick={() => setActiveTemplate(tpl.id)}
                  className={`glass-panel p-5 rounded-3xl border text-left cursor-pointer transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'border-cyan-400 bg-cyan-950/30 shadow-[0_0_35px_rgba(6,182,212,0.3)] scale-[1.02]'
                      : 'border-white/10 opacity-80 hover:opacity-100'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                        {tpl.category}
                      </span>
                      <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5" /> {tpl.atsCompatibility}% ATS
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mb-1">{tpl.name}</h3>
                    <p className="text-xs text-slate-400 mb-4">{tpl.description}</p>

                    {/* High-Fidelity Visual Preview Mockup */}
                    <div className="mb-4">
                      <TemplateVisualPreview templateId={tpl.id} accentColor={tpl.accentColor} />
                    </div>
                  </div>

                  <button
                    className={`w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                      isSelected ? 'bg-cyan-500 text-black font-bold shadow-lg shadow-cyan-500/30' : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {isSelected ? <><Check className="w-4 h-4" /> Selected Template</> : 'Select This Template'}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center max-w-3xl mx-auto pt-6">
            <button onClick={() => setActiveStep(1)} className="px-5 py-2.5 rounded-xl text-xs text-slate-400 hover:text-white flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Opportunity Strategy
            </button>
            <button
              onClick={() => setActiveStep(3)}
              className="glass-button px-8 py-3.5 rounded-full text-sm font-bold text-white inline-flex items-center gap-2 shadow-xl shadow-cyan-500/20"
            >
              Confirm Template & Next: Step 3 Personal Info
              <ArrowRight className="w-4 h-4 text-cyan-300" />
            </button>
          </div>
        </motion.div>
      )}

      {/* STEP 3: PERSONAL INFORMATION */}
      {activeStep === 3 && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-8 rounded-3xl border border-white/10 max-w-3xl mx-auto space-y-6">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase">STEP 03</span>
              <h3 className="text-xl font-bold text-white">Personal Information</h3>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
              Template: {TEMPLATES_CATALOG.find((t) => t.id === activeTemplate)?.name}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-mono text-slate-400">Full Name</label>
              <input
                type="text"
                value={cvData.personalInfo.fullName || ''}
                onChange={(e) => setCvData({ ...cvData, personalInfo: { ...cvData.personalInfo, fullName: e.target.value } })}
                className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-slate-400">Target Professional Title</label>
              <input
                type="text"
                value={cvData.personalInfo.jobTitle || ''}
                onChange={(e) => setCvData({ ...cvData, personalInfo: { ...cvData.personalInfo, jobTitle: e.target.value } })}
                className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-slate-400">Email Address</label>
              <input
                type="email"
                value={cvData.personalInfo.email || ''}
                onChange={(e) => setCvData({ ...cvData, personalInfo: { ...cvData.personalInfo, email: e.target.value } })}
                className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-mono text-slate-400">Phone / Location</label>
              <input
                type="text"
                value={cvData.personalInfo.location || ''}
                onChange={(e) => setCvData({ ...cvData, personalInfo: { ...cvData.personalInfo, location: e.target.value } })}
                className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center">
              <label className="text-xs font-mono text-slate-400">Executive Summary</label>
              <button
                disabled={aiLoadingField === 'summary'}
                onClick={() => handleImproveField('summary', cvData.personalInfo.summary)}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-mono flex items-center gap-1 cursor-pointer"
              >
                <Wand2 className="w-3.5 h-3.5" /> Improve with AI
              </button>
            </div>
            <textarea
              rows={4}
              value={cvData.personalInfo.summary || ''}
              onChange={(e) => setCvData({ ...cvData, personalInfo: { ...cvData.personalInfo, summary: e.target.value } })}
              className="w-full mt-1 p-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-cyan-400 focus:outline-none"
            />
          </div>

          <div className="flex justify-between items-center pt-4">
            <button onClick={() => setActiveStep(2)} className="px-5 py-2 text-xs text-slate-400 hover:text-white flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back to Step 2 Choose Template
            </button>
            <button onClick={() => setActiveStep(4)} className="glass-button px-6 py-2.5 rounded-full text-xs font-bold text-white flex items-center gap-2">
              Next: Education <ArrowRight className="w-4 h-4 text-cyan-300" />
            </button>
          </div>
        </motion.div>
      )}

      {/* STEP 4..8: Education, Experience, Projects, Skills, Certs */}
      {activeStep >= 4 && activeStep <= 8 && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-8 rounded-3xl border border-white/10 max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 uppercase">STEP 0{activeStep}</span>
              <h3 className="text-xl font-bold text-white">
                {wizardSteps[activeStep - 1].title}
              </h3>
            </div>
            <button
              onClick={() => setIsOcrOpen(true)}
              className="glass-button px-3.5 py-1.5 rounded-xl text-xs font-mono text-cyan-300 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" /> + Add Document (OCR or Text)
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 space-y-4">
            <div className="text-xs text-slate-300">
              Active Items in {wizardSteps[activeStep - 1].title}:
            </div>
            <div className="p-4 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-slate-200">
              ✓ Pre-populated in active template ({TEMPLATES_CATALOG.find((t) => t.id === activeTemplate)?.name}). You can edit, rewrite with AI, or add custom entries.
            </div>
          </div>

          <div className="flex justify-between items-center pt-4">
            <button onClick={() => setActiveStep(activeStep - 1)} className="px-5 py-2 text-xs text-slate-400 hover:text-white flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" /> Back
            </button>
            <button onClick={() => setActiveStep(activeStep + 1)} className="glass-button px-6 py-2.5 rounded-full text-xs font-bold text-white flex items-center gap-2">
              Next Section <ArrowRight className="w-4 h-4 text-cyan-300" />
            </button>
          </div>
        </motion.div>
      )}

      {/* STEP 9: AI POLISH & DOWNLOAD */}
      {activeStep === 9 && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
          <ATSAnalysisDashboard
            cvData={cvData}
            setCvData={setCvData}
            activeTemplate={activeTemplate}
            targetOpportunity={opportunityData}
            onProceedToDownload={() => onProceedToDownload()}
          />
        </motion.div>
      )}

      {/* Document Modal (Image OCR or Text) */}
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
