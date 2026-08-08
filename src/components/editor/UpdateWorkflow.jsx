import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileText, Check, LayoutTemplate, ArrowRight, ArrowLeft, Sparkles, ShieldCheck } from 'lucide-react';
import VisualCVEditor from './VisualCVEditor';
import OCRExtractionModal from './OCRExtractionModal';
import ATSAnalysisDashboard from './ATSAnalysisDashboard';
import TemplateVisualPreview from '../templates/TemplateVisualPreview';
import { TEMPLATES_CATALOG } from '../../data/initialData';

export default function UpdateWorkflow({ cvData, setCvData, activeTemplate, setActiveTemplate, onProceedToDownload }) {
  const [currentStep, setCurrentStep] = useState(1); // 1: Import/Template, 2: Edit & Extract, 3: ATS & Polish
  const [uploadedFile, setUploadedFile] = useState(null);
  const [templateChoiceMode, setTemplateChoiceMode] = useState('new'); // 'keep' | 'new'
  const [isOcrOpen, setIsOcrOpen] = useState(false);

  const steps = [
    { num: '01', title: 'Import & Template' },
    { num: '02', title: 'Edit & Extract' },
    { num: '03', title: 'ATS & AI Polish' },
    { num: '04', title: 'Download' }
  ];

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 max-w-6xl mx-auto">
      {/* Persistent Step Progress Indicator */}
      <div className="glass-panel p-4 rounded-full border border-white/10 mb-10 max-w-3xl mx-auto flex items-center justify-between shadow-xl">
        {steps.map((s, index) => {
          const isActive = currentStep === index + 1;
          const isDone = currentStep > index + 1;
          return (
            <div key={s.num} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-bold transition-all ${
                isActive ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/30' : isDone ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-500'
              }`}>
                {isDone ? '✓' : s.num}
              </div>
              <span className={`text-xs font-semibold hidden sm:inline ${isActive ? 'text-white' : 'text-slate-500'}`}>
                {s.title}
              </span>
              {index < steps.length - 1 && <span className="text-slate-700 text-xs">→</span>}
            </div>
          );
        })}
      </div>

      {/* STEP 1: Choose Template & Upload Existing CV */}
      {currentStep === 1 && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
              STEP 01 — IMPORT & TEMPLATE SELECTION
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-2">Upload CV & Choose Template</h2>
            <p className="text-sm text-slate-400">Select a template design or import your existing PDF/DOCX resume file.</p>
          </div>

          {/* 1. Template Choice Mode Selector */}
          <div className="glass-panel p-6 rounded-3xl border border-white/10 max-w-3xl mx-auto space-y-4">
            <h3 className="text-base font-bold text-white text-center">Template Option: Keep current design or improve it?</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button
                onClick={() => setTemplateChoiceMode('new')}
                className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                  templateChoiceMode === 'new' ? 'border-cyan-400 bg-cyan-950/20 text-white' : 'border-white/10 text-slate-400'
                }`}
              >
                <div className="font-bold text-sm">Choose CVShare Template (Recommended)</div>
                <div className="text-xs mt-1 text-slate-400">Upgrade to an ATS-Optimized 99% compliant layout.</div>
              </button>

              <button
                onClick={() => setTemplateChoiceMode('keep')}
                className={`p-4 rounded-2xl border text-left cursor-pointer transition-all ${
                  templateChoiceMode === 'keep' ? 'border-purple-400 bg-purple-950/20 text-white' : 'border-white/10 text-slate-400'
                }`}
              >
                <div className="font-bold text-sm">Keep Current Design</div>
                <div className="text-xs mt-1 text-slate-400">Maintain original formatting while polishing text & ATS score.</div>
              </button>
            </div>
          </div>

          {/* 2. File Upload Box */}
          {!uploadedFile ? (
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (e.dataTransfer.files?.[0]) setUploadedFile(e.dataTransfer.files[0]);
              }}
              className="glass-card-interactive rounded-3xl p-10 border-2 border-dashed border-cyan-500/40 text-center max-w-xl mx-auto cursor-pointer hover:border-cyan-400"
            >
              <input
                type="file"
                id="cv-upload-input"
                className="hidden"
                accept=".pdf,.doc,.docx"
                onChange={(e) => {
                  if (e.target.files?.[0]) setUploadedFile(e.target.files[0]);
                }}
              />
              <label htmlFor="cv-upload-input" className="cursor-pointer space-y-3 block">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                  <UploadCloud className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-base font-bold text-white">Click or drag your CV (PDF / DOCX)</div>
                  <p className="text-xs text-slate-400 mt-1">Instant document parsing & structural analysis</p>
                </div>
              </label>
            </div>
          ) : (
            <div className="glass-panel p-6 rounded-3xl border border-cyan-500/40 max-w-xl mx-auto text-left flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-8 h-8 text-cyan-400" />
                <div>
                  <div className="text-sm font-bold text-white">{uploadedFile.name}</div>
                  <div className="text-xs font-mono text-emerald-400">Document Uploaded Successfully</div>
                </div>
              </div>
              <button onClick={() => setUploadedFile(null)} className="text-xs text-slate-400 hover:text-white">Change</button>
            </div>
          )}

          {/* 3. Template Selection Carousel with Visual Mockups */}
          {templateChoiceMode === 'new' && (
            <div className="space-y-4 pt-4">
              <h3 className="text-xl font-bold text-white text-center">Select Template Visual Layout</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {TEMPLATES_CATALOG.map((tpl) => {
                  const isSelected = activeTemplate === tpl.id;
                  return (
                    <div
                      key={tpl.id}
                      onClick={() => setActiveTemplate(tpl.id)}
                      className={`glass-panel p-5 rounded-3xl border text-left cursor-pointer transition-all flex flex-col justify-between ${
                        isSelected
                          ? 'border-cyan-400 bg-cyan-950/20 shadow-[0_0_25px_rgba(6,182,212,0.2)]'
                          : 'border-white/10 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">{tpl.category}</span>
                          <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" /> {tpl.atsCompatibility}% ATS
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-white">{tpl.name}</h4>
                        <p className="text-xs text-slate-400 mt-1 mb-3">{tpl.description}</p>
                        <div className="mb-4">
                          <TemplateVisualPreview templateId={tpl.id} accentColor={tpl.accentColor} />
                        </div>
                      </div>

                      <button
                        className={`w-full py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 ${
                          isSelected ? 'bg-cyan-500 text-black font-bold' : 'bg-white/5 text-slate-300'
                        }`}
                      >
                        {isSelected ? <><Check className="w-4 h-4" /> Selected Template</> : 'Select Template'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div className="text-center pt-4">
            <button
              onClick={() => setCurrentStep(2)}
              className="glass-button px-8 py-3.5 rounded-full text-sm font-bold text-white inline-flex items-center gap-2 shadow-xl shadow-cyan-500/20"
            >
              Continue to Visual Editor
              <ArrowRight className="w-4 h-4 text-cyan-300" />
            </button>
          </div>
        </motion.div>
      )}

      {/* STEP 2: Edit & Extract */}
      {currentStep === 2 && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <VisualCVEditor
            cvData={cvData}
            setCvData={setCvData}
            activeTemplate={activeTemplate}
            onOpenOCR={() => setIsOcrOpen(true)}
          />

          <div className="flex justify-between items-center max-w-5xl mx-auto pt-4">
            <button
              onClick={() => setCurrentStep(1)}
              className="px-5 py-2.5 rounded-xl text-xs text-slate-400 hover:text-white flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Import & Template
            </button>

            <button
              onClick={() => setCurrentStep(3)}
              className="glass-button px-6 py-3 rounded-full text-xs font-bold text-white flex items-center gap-2"
            >
              Proceed to ATS & AI Polish
              <ArrowRight className="w-4 h-4 text-cyan-300" />
            </button>
          </div>
        </motion.div>
      )}

      {/* STEP 3: ATS & AI Polish */}
      {currentStep === 3 && (
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}>
          <ATSAnalysisDashboard
            cvData={cvData}
            setCvData={setCvData}
            activeTemplate={activeTemplate}
            targetOpportunity={null}
            onProceedToDownload={() => onProceedToDownload()}
          />
        </motion.div>
      )}

      {/* Document Import Modal (OCR or Text) */}
      <OCRExtractionModal
        isOpen={isOcrOpen}
        onClose={() => setIsOcrOpen(false)}
        onConfirmInsert={(ocrResult) => {
          if (ocrResult.type.includes("Internship") || ocrResult.type.includes("Work")) {
            const data = ocrResult.extractedData;
            setCvData((prev) => ({
              ...prev,
              experience: [
                ...prev.experience,
                {
                  id: `exp-${Date.now()}`,
                  role: data.role || "Software Intern",
                  company: data.company || "Company",
                  startDate: data.duration || "2023",
                  description: `Extracted via OCR/Text from ${ocrResult.type}`,
                  achievements: data.achievements || ["Recognized for outstanding technical contribution."]
                }
              ]
            }));
          } else {
            const data = ocrResult.extractedData;
            setCvData((prev) => ({
              ...prev,
              certifications: [
                ...prev.certifications,
                {
                  id: `cert-${Date.now()}`,
                  name: data.title || "Technical Certificate",
                  issuer: data.issuer || data.institution || "Issuing Body",
                  date: data.date || "2024"
                }
              ]
            }));
          }
        }}
      />
    </div>
  );
}
