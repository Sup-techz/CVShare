import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileCheck, Sparkles, Check, X, ShieldAlert, Cpu, RefreshCw, FileText, Edit3, Wand2, Plus } from 'lucide-react';
import { parseDocumentOCR, improveWithAI } from '../../services/aiService';

export default function OCRExtractionModal({ isOpen, onClose, onConfirmInsert }) {
  const [activeTab, setActiveTab] = useState('ocr'); // 'ocr' | 'text'

  // OCR state
  const [file, setFile] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState('');
  const [extractedResult, setExtractedResult] = useState(null);

  // Text state
  const [textDoc, setTextDoc] = useState({
    type: 'Certificate / Achievement',
    title: '',
    issuer: '',
    date: '',
    skills: '',
    description: ''
  });
  const [isAiPolishing, setIsAiPolishing] = useState(false);

  const handleFileUpload = async (uploadedFile) => {
    setFile(uploadedFile);
    setIsScanning(true);
    try {
      const result = await parseDocumentOCR(uploadedFile, (msg) => setScanStep(msg));
      setExtractedResult(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsScanning(false);
      setScanStep('');
    }
  };

  const handleApproveAndInsertOCR = () => {
    if (extractedResult && extractedResult.extractedData) {
      onConfirmInsert(extractedResult);
      handleResetAndClose();
    }
  };

  const handleInsertManualText = () => {
    if (!textDoc.title && !textDoc.issuer) return;

    const formattedData = {
      type: textDoc.type,
      confidence: 100,
      extractedData: {
        title: textDoc.title || 'Certification / Document',
        company: textDoc.issuer || textDoc.title,
        issuer: textDoc.issuer,
        role: textDoc.title,
        duration: textDoc.date || '2024',
        date: textDoc.date || '2024',
        skills: textDoc.skills ? textDoc.skills.split(',').map((s) => s.trim()) : ['Skill'],
        achievements: textDoc.description ? [textDoc.description] : ['Achieved official certification credential.']
      }
    };

    onConfirmInsert(formattedData);
    handleResetAndClose();
  };

  const handleAiPolishTextDoc = async () => {
    if (!textDoc.description) return;
    setIsAiPolishing(true);
    try {
      const polished = await improveWithAI(textDoc.description, 'certification');
      setTextDoc((prev) => ({ ...prev, description: polished }));
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiPolishing(false);
    }
  };

  const handleResetAndClose = () => {
    setFile(null);
    setExtractedResult(null);
    setTextDoc({
      type: 'Certificate / Achievement',
      title: '',
      issuer: '',
      date: '',
      skills: '',
      description: ''
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-lg">
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        className="glass-panel w-full max-w-2xl p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl text-left text-white relative overflow-hidden"
      >
        {/* Laser Line when Scanning */}
        {isScanning && <div className="laser-line" />}

        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                Add Document & Credentials
              </h3>
              <p className="text-xs text-slate-400">
                Extract from certificate image/PDF or enter information via text form.
              </p>
            </div>
          </div>
          <button
            onClick={handleResetAndClose}
            className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector Tabs: OCR Image/PDF vs Manual Text */}
        <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white/[0.03] border border-white/10 mb-6">
          <button
            onClick={() => setActiveTab('ocr')}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'ocr' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <UploadCloud className="w-4 h-4" /> Option A: Scan Image / PDF (OCR)
          </button>
          <button
            onClick={() => setActiveTab('text')}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              activeTab === 'text' ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Edit3 className="w-4 h-4" /> Option B: Enter via Text Form
          </button>
        </div>

        {/* TAB 1: OCR DOCUMENT SCAN */}
        {activeTab === 'ocr' && (
          <div>
            {!file && !extractedResult && (
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  if (e.dataTransfer.files?.[0]) handleFileUpload(e.dataTransfer.files[0]);
                }}
                className="border-2 border-dashed border-white/20 rounded-2xl p-8 text-center hover:border-cyan-400/60 transition-colors cursor-pointer bg-white/[0.02]"
              >
                <input
                  type="file"
                  id="ocr-file-input"
                  className="hidden"
                  accept="image/*,application/pdf"
                  onChange={(e) => {
                    if (e.target.files?.[0]) handleFileUpload(e.target.files[0]);
                  }}
                />
                <label htmlFor="ocr-file-input" className="cursor-pointer space-y-3 block">
                  <div className="w-14 h-14 mx-auto rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <UploadCloud className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-white">Click or drag certificate image / PDF here</span>
                    <p className="text-xs text-slate-400 mt-1">Supports Internship Letters, Marksheets, AWS/Course Certificates, Awards</p>
                  </div>
                  <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-cyan-300">
                    PNG, JPG, PDF up to 10MB
                  </span>
                </label>
              </div>
            )}

            {isScanning && (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 animate-bounce">
                  <RefreshCw className="w-8 h-8 animate-spin" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-white">Processing Document Intelligence</h4>
                  <p className="text-xs font-mono text-cyan-400">{scanStep}</p>
                </div>
              </div>
            )}

            {extractedResult && !isScanning && (
              <div className="space-y-6">
                <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FileCheck className="w-6 h-6 text-cyan-400" />
                    <div>
                      <div className="text-xs font-mono text-cyan-300">DOCUMENT CLASSIFIED</div>
                      <h4 className="text-sm font-bold text-white">{extractedResult.type}</h4>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-mono">
                    {extractedResult.confidence}% OCR Accuracy
                  </span>
                </div>

                <div className="space-y-3 bg-white/[0.02] p-4 rounded-2xl border border-white/10">
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Extracted Attributes for Approval
                  </div>
                  {Object.entries(extractedResult.extractedData).map(([key, val]) => (
                    <div key={key} className="flex items-start gap-3 text-xs border-b border-white/5 pb-2">
                      <div className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <div>
                        <span className="font-mono text-slate-400 uppercase text-[10px]">{key}: </span>
                        <span className="text-white font-medium">
                          {Array.isArray(val) ? val.join(", ") : val}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    onClick={() => { setFile(null); setExtractedResult(null); }}
                    className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
                  >
                    Scan Another Document
                  </button>
                  <button
                    onClick={handleApproveAndInsertOCR}
                    className="glass-button px-5 py-2.5 rounded-xl text-xs font-semibold text-white flex items-center gap-2"
                  >
                    <Check className="w-4 h-4" /> Approve & Insert into CV
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MANUAL TEXT ENTRY FORM */}
        {activeTab === 'text' && (
          <div className="space-y-4 max-h-[65vh] overflow-y-auto pr-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-mono text-slate-400">Document Type</label>
                <select
                  value={textDoc.type}
                  onChange={(e) => setTextDoc({ ...textDoc, type: e.target.value })}
                  className="w-full mt-1 p-2.5 rounded-xl bg-slate-900 border border-white/10 text-white text-xs focus:border-purple-400 focus:outline-none"
                >
                  <option value="Certificate / Achievement">Certificate / Achievement</option>
                  <option value="Internship / Experience Letter">Internship / Experience Letter</option>
                  <option value="Academic Marksheet">Academic Marksheet</option>
                  <option value="Award / Credential">Award / Honor</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-mono text-slate-400">Certificate / Role Title</label>
                <input
                  type="text"
                  placeholder="e.g. AWS Certified Developer or ML Intern"
                  value={textDoc.title}
                  onChange={(e) => setTextDoc({ ...textDoc, title: e.target.value })}
                  className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-purple-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-mono text-slate-400">Issuing Body / Organization</label>
                <input
                  type="text"
                  placeholder="e.g. Amazon Web Services, Google, Meta"
                  value={textDoc.issuer}
                  onChange={(e) => setTextDoc({ ...textDoc, issuer: e.target.value })}
                  className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-purple-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-mono text-slate-400">Date / Issue Year</label>
                <input
                  type="text"
                  placeholder="e.g. Jun 2023 - Sep 2023 or 2024"
                  value={textDoc.date}
                  onChange={(e) => setTextDoc({ ...textDoc, date: e.target.value })}
                  className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-purple-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-mono text-slate-400">Skills Gained (Comma Separated)</label>
              <input
                type="text"
                placeholder="e.g. React, WebGL, TypeScript, System Architecture"
                value={textDoc.skills}
                onChange={(e) => setTextDoc({ ...textDoc, skills: e.target.value })}
                className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-purple-400 focus:outline-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label className="text-xs font-mono text-slate-400">Key Outcomes & Description</label>
                <button
                  disabled={isAiPolishing || !textDoc.description}
                  onClick={handleAiPolishTextDoc}
                  className="text-[11px] text-purple-400 hover:text-purple-300 font-mono flex items-center gap-1 cursor-pointer"
                >
                  <Wand2 className="w-3 h-3" /> Improve with AI
                </button>
              </div>
              <textarea
                rows={3}
                placeholder="e.g. Built responsive web tools and received top distinction award..."
                value={textDoc.description}
                onChange={(e) => setTextDoc({ ...textDoc, description: e.target.value })}
                className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-purple-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
              <button
                onClick={handleResetAndClose}
                className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                disabled={!textDoc.title && !textDoc.issuer}
                onClick={handleInsertManualText}
                className="glass-button px-5 py-2.5 rounded-xl text-xs font-semibold text-white flex items-center gap-2 disabled:opacity-50"
              >
                <Plus className="w-4 h-4" /> Add Document to CV
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
