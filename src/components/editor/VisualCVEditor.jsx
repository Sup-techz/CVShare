import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Edit3, Sparkles, Plus, Trash2, Check, RefreshCw, Wand2, X, FileText } from 'lucide-react';
import { improveWithAI } from '../../services/aiService';
import RenderedCVDocument from '../templates/RenderedCVDocument';

export default function VisualCVEditor({ cvData, setCvData, activeTemplate, onOpenOCR }) {
  const [selectedSection, setSelectedSection] = useState(null);
  const [editingItem, setEditingItem] = useState(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiStatusMsg, setAiStatusMsg] = useState('');

  // Handle section click to open contextual liquid-glass editor
  const handleSectionClick = (sectionKey, itemData = null) => {
    setSelectedSection(sectionKey);
    setEditingItem(itemData ? { ...itemData } : null);
  };

  // Handle AI rewrite for selected item text
  const handleAiPolishItem = async (textKey, currentValue) => {
    setIsAiLoading(true);
    try {
      const improved = await improveWithAI(currentValue, selectedSection, (msg) => setAiStatusMsg(msg));
      setEditingItem((prev) => ({
        ...prev,
        [textKey]: improved
      }));
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiLoading(false);
      setAiStatusMsg('');
    }
  };

  // Save changes from contextual editor to main CV state
  const handleSaveModal = () => {
    if (!selectedSection) return;

    if (selectedSection === 'personalInfo') {
      setCvData((prev) => ({ ...prev, personalInfo: { ...editingItem } }));
    } else if (editingItem && editingItem.id) {
      setCvData((prev) => ({
        ...prev,
        [selectedSection]: prev[selectedSection].map((item) =>
          item.id === editingItem.id ? editingItem : item
        )
      }));
    }
    setSelectedSection(null);
    setEditingItem(null);
  };

  return (
    <div className="relative w-full max-w-5xl mx-auto my-6">
      {/* Top Banner Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 bg-slate-900/80 p-4 rounded-2xl border border-white/10 glass-panel">
        <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
          INTERACTIVE CV VISUAL EDITOR — TEMPLATE: {(activeTemplate || 'ats-friendly').toUpperCase()}
        </div>
        <button
          onClick={onOpenOCR}
          className="glass-button px-4 py-2 rounded-xl text-xs font-semibold text-white flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-cyan-400" />
          + Add document (OCR or Text)
        </button>
      </div>

      {/* Rendered Visual Document for Selected Template */}
      <RenderedCVDocument
        cvData={cvData}
        activeTemplate={activeTemplate}
        onSectionClick={handleSectionClick}
        isInteractive={true}
      />

      {/* Contextual Liquid-Glass Modal Editor */}
      <AnimatePresence>
        {selectedSection && editingItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-panel w-full max-w-xl p-6 sm:p-8 rounded-3xl border border-white/20 shadow-2xl text-left text-white"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-wider text-xs font-mono">
                      Edit {selectedSection}
                    </h3>
                    <p className="text-xs text-slate-400">Contextual Spatial Editor</p>
                  </div>
                </div>
                <button
                  onClick={() => { setSelectedSection(null); setEditingItem(null); }}
                  className="p-1 rounded-full text-slate-400 hover:text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Dynamic Modal Form Fields */}
              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                {selectedSection === 'personalInfo' && (
                  <>
                    <div>
                      <label className="text-xs font-mono text-slate-400">Full Name</label>
                      <input
                        type="text"
                        value={editingItem.fullName || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, fullName: e.target.value })}
                        className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-mono text-slate-400">Professional Title</label>
                      <input
                        type="text"
                        value={editingItem.jobTitle || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, jobTitle: e.target.value })}
                        className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-mono text-slate-400">Executive Summary</label>
                        <button
                          disabled={isAiLoading}
                          onClick={() => handleAiPolishItem('summary', editingItem.summary)}
                          className="text-[11px] text-cyan-400 hover:text-cyan-300 font-mono flex items-center gap-1 cursor-pointer"
                        >
                          <Wand2 className="w-3 h-3" /> Improve with AI
                        </button>
                      </div>
                      <textarea
                        rows={4}
                        value={editingItem.summary || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, summary: e.target.value })}
                        className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                  </>
                )}

                {selectedSection === 'experience' && (
                  <>
                    <div>
                      <label className="text-xs font-mono text-slate-400">Job Title / Role</label>
                      <input
                        type="text"
                        value={editingItem.role || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, role: e.target.value })}
                        className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-mono text-slate-400">Company Name</label>
                      <input
                        type="text"
                        value={editingItem.company || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, company: e.target.value })}
                        className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400"
                      />
                    </div>
                    <div>
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-mono text-slate-400">Main Description</label>
                        <button
                          disabled={isAiLoading}
                          onClick={() => handleAiPolishItem('description', editingItem.description)}
                          className="text-[11px] text-cyan-400 hover:text-cyan-300 font-mono flex items-center gap-1"
                        >
                          <Wand2 className="w-3 h-3" /> Improve with AI
                        </button>
                      </div>
                      <textarea
                        rows={3}
                        value={editingItem.description || ''}
                        onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                        className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-cyan-400"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Status Message */}
              {isAiLoading && (
                <div className="mt-4 p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono flex items-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
                  {aiStatusMsg || "AI Engine polishing content..."}
                </div>
              )}

              {/* Modal Buttons */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-end gap-3">
                <button
                  onClick={() => { setSelectedSection(null); setEditingItem(null); }}
                  className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveModal}
                  className="glass-button px-5 py-2 rounded-xl text-xs font-semibold text-white flex items-center gap-2"
                >
                  <Check className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
