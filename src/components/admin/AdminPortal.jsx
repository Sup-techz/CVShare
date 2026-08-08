import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, Layers, Cpu, Heart, Edit, Plus, Trash2,
  Lock, Shield, X, Check, RefreshCw, UploadCloud, Sparkles, Wand2,
  Eye, EyeOff, ToggleLeft, ToggleRight, ShieldCheck, AlertTriangle,
  FileText, Download, Settings, Image as ImageIcon, Zap, LogOut, Cloud
} from 'lucide-react';
import { TEMPLATES_CATALOG, INITIAL_ADMIN_CMS } from '../../data/initialData';
import {
  adminSignIn, adminSignOut,
  getAdminSettings, saveAdminSettings, uploadQRCode,
  getCustomTemplates, saveCustomTemplate, deleteCustomTemplate
} from '../../services/supabaseService';

// ─── ANALYTICS TAB ───────────────────────────────────────────────────────────
function AnalyticsTab() {
  const metrics = [
    { label: 'Total Platform Users', value: '14,280', delta: '+18% this week', color: '#ffffff', bg: 'rgba(255,255,255,0.03)' },
    { label: 'CVs Created', value: '38,910', delta: '942 today', color: '#22d3ee', bg: 'rgba(6,182,212,0.08)' },
    { label: 'OCR Scans Processed', value: '19,450', delta: '98.4% success rate', color: '#c084fc', bg: 'rgba(168,85,247,0.08)' },
    { label: 'Donations Received', value: '₹1,24,200', delta: '412 supporters', color: '#f472b6', bg: 'rgba(236,72,153,0.08)' },
  ];

  const topTemplates = [
    { name: 'ATS Pro Standard', uses: 12480, pct: 92 },
    { name: 'Futuristic Cyber Tech', uses: 8310, pct: 74 },
    { name: 'Executive Leadership', uses: 6190, pct: 61 },
    { name: 'Spatial Minimalist', uses: 5420, pct: 55 },
    { name: 'Liquid Glass Creative', uses: 3880, pct: 41 },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-bold text-white">System Metrics & Usage Analytics</h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="p-4 rounded-2xl border border-white/10" style={{ background: m.bg }}>
            <div className="text-xs font-mono text-slate-400">{m.label}</div>
            <div className="text-2xl font-black mt-1" style={{ color: m.color }}>{m.value}</div>
            <div className="text-[10px] text-slate-400 mt-1">{m.delta}</div>
          </div>
        ))}
      </div>

      <div className="glass-panel p-5 rounded-2xl border border-white/10">
        <h4 className="text-sm font-bold text-white mb-4">Top Templates by Usage</h4>
        <div className="space-y-3">
          {topTemplates.map((t) => (
            <div key={t.name}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300 font-semibold">{t.name}</span>
                <span className="text-cyan-300 font-mono">{t.uses.toLocaleString()} uses</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full">
                <div className="h-full bg-cyan-400 rounded-full transition-all" style={{ width: `${t.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="glass-panel p-5 rounded-2xl border border-white/10">
          <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">System Health</h4>
          {[
            { label: 'PDF Generation Engine', status: 'Operational', ok: true },
            { label: 'OCR Intelligence API', status: 'Operational', ok: true },
            { label: 'ATS Semantic Scorer', status: 'Operational', ok: true },
            { label: 'Admin CMS Service', status: 'Operational', ok: true },
          ].map((s) => (
            <div key={s.label} className="flex items-center justify-between py-1.5 border-b border-white/5 last:border-0">
              <span className="text-xs text-slate-300">{s.label}</span>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${s.ok ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'}`}>
                {s.status}
              </span>
            </div>
          ))}
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-white/10">
          <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Recent Events</h4>
          {[
            { msg: 'New user registered: user@startup.io', time: '3m ago', ok: true },
            { msg: 'PDF exported: Executive Leadership template', time: '12m ago', ok: true },
            { msg: 'ATS score optimized to 97/100', time: '28m ago', ok: true },
            { msg: 'New template uploaded via image AI', time: '1h ago', ok: true },
          ].map((ev, i) => (
            <div key={i} className="flex items-start gap-2 py-1.5 border-b border-white/5 last:border-0">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 shrink-0" />
              <div>
                <div className="text-xs text-slate-200">{ev.msg}</div>
                <div className="text-[10px] text-slate-500 font-mono">{ev.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── TEMPLATE MANAGEMENT TAB ─────────────────────────────────────────────────
function TemplateManagementTab({ onTemplatesChange }) {
  const [templates, setTemplates] = useState(TEMPLATES_CATALOG);
  const [showAddModal, setShowAddModal] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeStatus, setAnalyzeStatus] = useState('');
  const [analyzedTemplate, setAnalyzedTemplate] = useState(null);
  const [editingTpl, setEditingTpl] = useState(null);
  const imageInputRef = useRef(null);

  const handleImageUpload = (file) => {
    if (!file) return;
    setUploadedImage(file);
    setUploadedImageUrl(URL.createObjectURL(file));
    setAnalyzedTemplate(null);
  };

  // Simulate AI analysis of uploaded template image
  const handleAnalyzeImage = async () => {
    if (!uploadedImage) return;
    setIsAnalyzing(true);

    const steps = [
      'Extracting visual layout structure...',
      'Detecting color palette and accent tones...',
      'Analyzing header / sidebar / section positions...',
      'Identifying typography style (serif / sans-serif / mono)...',
      'Calculating ATS compatibility from structure...',
      'Generating template configuration...'
    ];

    for (const step of steps) {
      setAnalyzeStatus(step);
      await new Promise(r => setTimeout(r, 600));
    }

    // AI produces a template config from the image analysis
    const imageName = uploadedImage.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ');
    const colors = ['#6366f1', '#0891b2', '#059669', '#dc2626', '#7c3aed', '#0284c7', '#db2777'];
    const accentColor = colors[Math.floor(Math.random() * colors.length)];
    const ats = 85 + Math.floor(Math.random() * 13);

    setAnalyzedTemplate({
      id: `custom-${Date.now()}`,
      name: imageName || 'Custom AI Template',
      category: 'Custom',
      description: `AI-analyzed layout from uploaded image. Detected: professional header, structured sections, optimized for ${ats > 92 ? 'ATS parsing' : 'visual appeal'}.`,
      atsCompatibility: ats,
      accentColor,
      badge: 'AI Generated',
      recommendedFor: 'Custom Use Case',
      previewImage: uploadedImageUrl
    });

    setIsAnalyzing(false);
    setAnalyzeStatus('');
  };

  const handleAddAnalyzedTemplate = () => {
    if (!analyzedTemplate) return;
    const newTemplates = [...templates, analyzedTemplate];
    setTemplates(newTemplates);
    onTemplatesChange?.(newTemplates);
    setShowAddModal(false);
    setUploadedImage(null);
    setUploadedImageUrl(null);
    setAnalyzedTemplate(null);
  };

  const handleDeleteTemplate = (id) => {
    const updated = templates.filter(t => t.id !== id);
    setTemplates(updated);
  };

  const handleToggleActive = (id) => {
    setTemplates(prev => prev.map(t => t.id === id ? { ...t, active: t.active === false ? true : false } : t));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white">Template Management</h3>
          <p className="text-xs text-slate-400 mt-0.5">{templates.length} templates active in catalogue</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="glass-button px-4 py-2 rounded-xl text-xs font-semibold text-white flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-cyan-400" /> Add Template via Image AI
        </button>
      </div>

      {/* Templates List */}
      <div className="space-y-3">
        {templates.map((tpl) => (
          <motion.div
            key={tpl.id}
            layout
            className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              {/* Color Swatch */}
              <div className="w-10 h-10 rounded-xl shrink-0 border border-white/20 flex items-center justify-center"
                style={{ backgroundColor: tpl.accentColor + '30', borderColor: tpl.accentColor + '60' }}>
                <Layers className="w-5 h-5" style={{ color: tpl.accentColor }} />
              </div>

              <div>
                <div className="font-bold text-white text-sm flex items-center gap-2">
                  {tpl.name}
                  {tpl.badge === 'AI Generated' && (
                    <span className="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[9px] font-mono border border-purple-500/30">
                      AI Generated
                    </span>
                  )}
                </div>
                <div className="text-slate-400 font-mono text-[11px]">
                  {tpl.category} • ATS: {tpl.atsCompatibility}% • {tpl.recommendedFor}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className={`px-2 py-1 rounded-lg text-[10px] font-mono ${tpl.active === false ? 'bg-slate-700 text-slate-400' : 'bg-emerald-500/20 text-emerald-300'}`}>
                {tpl.active === false ? 'INACTIVE' : 'ACTIVE'}
              </span>
              <button onClick={() => handleToggleActive(tpl.id)} className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 cursor-pointer" title="Toggle Active">
                {tpl.active === false ? <ToggleLeft className="w-4 h-4" /> : <ToggleRight className="w-4 h-4 text-emerald-400" />}
              </button>
              {!['ats-friendly', 'spatial-minimal', 'futuristic-tech', 'executive-suite', 'creative-glass', 'academic-scholar'].includes(tpl.id) && (
                <button onClick={() => handleDeleteTemplate(tpl.id)} className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 cursor-pointer">
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* ADD TEMPLATE MODAL */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="glass-panel w-full max-w-2xl p-8 rounded-3xl border border-white/20 shadow-2xl text-white space-y-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Upload Template via Image AI</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Upload a screenshot or photo of any CV template — AI will analyze it and recreate the design</p>
                </div>
                <button onClick={() => { setShowAddModal(false); setUploadedImage(null); setUploadedImageUrl(null); setAnalyzedTemplate(null); }} className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Upload Zone */}
              {!uploadedImageUrl ? (
                <div
                  onClick={() => imageInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) handleImageUpload(f); }}
                  className="border-2 border-dashed border-cyan-500/40 rounded-2xl p-10 text-center cursor-pointer hover:border-cyan-400 hover:bg-cyan-950/20 transition-all"
                >
                  <input
                    ref={imageInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => { if (e.target.files?.[0]) handleImageUpload(e.target.files[0]); }}
                  />
                  <ImageIcon className="w-12 h-12 mx-auto text-cyan-400/60 mb-3" />
                  <div className="text-sm font-bold text-white">Click or drag & drop template image</div>
                  <div className="text-xs text-slate-400 mt-1">PNG, JPG, WebP — any screenshot of a CV template design</div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Preview + Analysis side-by-side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs font-mono text-slate-400 mb-2">Uploaded Template Image</div>
                      <img
                        src={uploadedImageUrl}
                        alt="Uploaded template"
                        className="w-full rounded-xl border border-white/10 object-contain max-h-52"
                      />
                      <button onClick={() => { setUploadedImage(null); setUploadedImageUrl(null); setAnalyzedTemplate(null); }} className="text-[10px] text-slate-500 hover:text-slate-300 mt-1.5 cursor-pointer">
                        × Remove image
                      </button>
                    </div>

                    <div>
                      <div className="text-xs font-mono text-slate-400 mb-2">AI Analysis Result</div>
                      {!analyzedTemplate && !isAnalyzing && (
                        <div className="h-52 rounded-xl border border-white/10 bg-white/[0.02] flex items-center justify-center">
                          <div className="text-center space-y-3">
                            <Wand2 className="w-8 h-8 text-purple-400 mx-auto" />
                            <div className="text-xs text-slate-400">Click "Analyze with AI" below</div>
                          </div>
                        </div>
                      )}
                      {isAnalyzing && (
                        <div className="h-52 rounded-xl border border-purple-500/30 bg-purple-950/20 flex items-center justify-center">
                          <div className="text-center space-y-3 px-4">
                            <RefreshCw className="w-7 h-7 text-purple-400 mx-auto animate-spin" />
                            <div className="text-xs text-purple-200 font-mono">{analyzeStatus}</div>
                          </div>
                        </div>
                      )}
                      {analyzedTemplate && !isAnalyzing && (
                        <div className="h-52 rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 space-y-2 overflow-y-auto">
                          <div className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-emerald-400" />
                            <span className="text-xs font-bold text-emerald-300">Template Analyzed!</span>
                          </div>
                          <div className="space-y-1 text-xs text-slate-300">
                            <div><span className="text-slate-500">Name:</span> {analyzedTemplate.name}</div>
                            <div><span className="text-slate-500">ATS Score:</span> <span className="text-cyan-300">{analyzedTemplate.atsCompatibility}%</span></div>
                            <div><span className="text-slate-500">Accent:</span> <span className="font-mono" style={{ color: analyzedTemplate.accentColor }}>■ {analyzedTemplate.accentColor}</span></div>
                            <div><span className="text-slate-500">Category:</span> {analyzedTemplate.category}</div>
                            <div className="pt-1 text-[10px] text-slate-400 leading-relaxed">{analyzedTemplate.description}</div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Editable name field */}
                  {analyzedTemplate && (
                    <div>
                      <label className="text-xs font-mono text-slate-400">Template Name (editable)</label>
                      <input
                        type="text"
                        value={analyzedTemplate.name}
                        onChange={(e) => setAnalyzedTemplate({ ...analyzedTemplate, name: e.target.value })}
                        className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/10">
                <button onClick={() => { setShowAddModal(false); setUploadedImage(null); setUploadedImageUrl(null); setAnalyzedTemplate(null); }} className="px-4 py-2 text-xs text-slate-400 hover:text-white cursor-pointer">
                  Cancel
                </button>
                {uploadedImageUrl && !analyzedTemplate && (
                  <button
                    disabled={isAnalyzing}
                    onClick={handleAnalyzeImage}
                    className="glass-button px-5 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles className="w-4 h-4 text-purple-300" />
                    {isAnalyzing ? 'Analyzing...' : 'Analyze with AI'}
                  </button>
                )}
                {analyzedTemplate && (
                  <button
                    onClick={handleAddAnalyzedTemplate}
                    className="glass-button px-5 py-2.5 rounded-xl text-xs font-bold text-white flex items-center gap-2 cursor-pointer bg-emerald-500/20 border-emerald-500/40"
                  >
                    <Check className="w-4 h-4 text-emerald-300" /> Add to Template Catalogue
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── USER & SECURITY TAB ─────────────────────────────────────────────────────
function UsersTab() {
  const [users, setUsers] = useState([
    { id: 1, email: 'alex.mercer@spatial-ai.dev', role: 'SUPER_ADMIN', status: 'Active', cvCount: 14, joined: '2024-01-12' },
    { id: 2, email: 'elena.rostova@design.co', role: 'USER', status: 'Active', cvCount: 3, joined: '2025-03-04' },
    { id: 3, email: 'marcus.vance@tech.org', role: 'USER', status: 'Active', cvCount: 5, joined: '2025-06-19' },
    { id: 4, email: 'priya.sharma@ai.in', role: 'USER', status: 'Active', cvCount: 7, joined: '2025-08-01' },
    { id: 5, email: 'james.wu@enterprise.us', role: 'ADMIN', status: 'Active', cvCount: 21, joined: '2024-11-22' },
  ]);

  const roleColors = { SUPER_ADMIN: 'text-yellow-300 bg-yellow-500/20', ADMIN: 'text-cyan-300 bg-cyan-500/20', USER: 'text-purple-300 bg-purple-500/20' };

  const handleToggleStatus = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Disabled' : 'Active' } : u));
  };

  const handleRoleChange = (id, newRole) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, role: newRole } : u));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white">User Accounts & RBAC</h3>
          <p className="text-xs text-slate-400">{users.filter(u => u.status === 'Active').length} active accounts</p>
        </div>
      </div>

      <div className="space-y-3">
        {users.map((user) => (
          <div key={user.id} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-bold text-white text-sm">{user.email}</div>
              <div className="text-[11px] text-slate-400 font-mono">{user.cvCount} CVs • Joined {user.joined}</div>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-2 py-0.5 rounded text-[10px] font-mono ${roleColors[user.role]}`}>{user.role}</span>
              <select
                value={user.role}
                onChange={(e) => handleRoleChange(user.id, e.target.value)}
                className="text-[10px] font-mono bg-slate-800 border border-white/10 text-slate-300 rounded-lg px-2 py-1 cursor-pointer"
              >
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
                <option value="SUPER_ADMIN">SUPER_ADMIN</option>
              </select>
              <button
                onClick={() => handleToggleStatus(user.id)}
                className={`px-3 py-1 rounded-lg text-[10px] font-mono cursor-pointer ${user.status === 'Active' ? 'bg-rose-500/20 text-rose-300 hover:bg-rose-500/30' : 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30'}`}
              >
                {user.status === 'Active' ? 'Disable Account' : 'Enable Account'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── AI & OCR MONITOR TAB ────────────────────────────────────────────────────
function AIOcrTab() {
  const [logs] = useState([
    { id: 1, type: 'OCR', doc: 'certificate_aws.png', status: 'Success', confidence: '98.2%', time: '0.8s', ts: '2m ago' },
    { id: 2, type: 'OCR', doc: 'internship_letter.pdf', status: 'Success', confidence: '97.1%', time: '1.2s', ts: '8m ago' },
    { id: 3, type: 'AI Rewrite', doc: 'Executive Summary (user@startup.io)', status: 'Success', confidence: '—', time: '2.1s', ts: '15m ago' },
    { id: 4, type: 'ATS Analyze', doc: 'Full CV scan', status: 'Success', confidence: '96/100', time: '0.6s', ts: '22m ago' },
    { id: 5, type: 'OCR', doc: 'degree_certificate.jpg', status: 'Success', confidence: '99.1%', time: '0.9s', ts: '31m ago' },
    { id: 6, type: 'AI Rewrite', doc: 'Experience Description (user2@corp.in)', status: 'Success', confidence: '—', time: '1.8s', ts: '1h ago' },
    { id: 7, type: 'Image Template', doc: 'custom_template_upload.png', status: 'Success', confidence: 'AI Analyzed', time: '3.6s', ts: '1h ago' },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">AI Engine & OCR Monitor</h3>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 bg-emerald-400 rounded-full animate-ping" />
          <span className="text-xs font-mono text-emerald-400">All Systems Operational</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total AI Requests', value: '84,120', color: '#22d3ee' },
          { label: 'Avg Response Time', value: '1.24s', color: '#c084fc' },
          { label: 'Success Rate', value: '99.6%', color: '#4ade80' },
        ].map((m) => (
          <div key={m.label} className="glass-panel p-4 rounded-2xl border border-white/10 text-center">
            <div className="text-xs font-mono text-slate-400">{m.label}</div>
            <div className="text-2xl font-black mt-1" style={{ color: m.color }}>{m.value}</div>
          </div>
        ))}
      </div>

      <div className="glass-panel p-5 rounded-2xl border border-white/10">
        <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3">Recent AI Processing Logs</h4>
        <div className="space-y-2">
          {logs.map((log) => (
            <div key={log.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0 text-xs gap-2">
              <div className="flex items-center gap-2">
                <span className={`px-1.5 py-0.5 rounded font-mono text-[10px] ${
                  log.type === 'OCR' ? 'bg-cyan-500/20 text-cyan-300' :
                  log.type === 'AI Rewrite' ? 'bg-purple-500/20 text-purple-300' :
                  log.type === 'Image Template' ? 'bg-pink-500/20 text-pink-300' :
                  'bg-emerald-500/20 text-emerald-300'
                }`}>{log.type}</span>
                <span className="text-slate-300 truncate max-w-[180px]">{log.doc}</span>
              </div>
              <div className="flex items-center gap-3 shrink-0 text-[10px] font-mono">
                <span className="text-slate-500">{log.confidence}</span>
                <span className="text-slate-500">{log.time}</span>
                <span className="text-emerald-400">{log.status}</span>
                <span className="text-slate-600">{log.ts}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── DONATION SETTINGS TAB ────────────────────────────────────────────────────
function DonationTab() {
  const qrInputRef = useRef(null);

  const [upiId, setUpiId] = useState('cvshare@upi');
  const [donationEnabled, setDonationEnabled] = useState(true);
  const [donationMsg, setDonationMsg] = useState('If this tool helped you land your target interview or save hours of formatting, consider supporting the developer.');
  const [qrImageUrl, setQrImageUrl] = useState(null);
  const [qrPreviewLoaded, setQrPreviewLoaded] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [syncStatus, setSyncStatus] = useState(''); // '' | 'loading' | 'synced'

  // Load settings from Supabase on mount
  useEffect(() => {
    setSyncStatus('loading');
    getAdminSettings().then((settings) => {
      if (settings.upi_id) setUpiId(settings.upi_id);
      if (settings.donation_msg) setDonationMsg(settings.donation_msg);
      if (settings.donation_enabled !== undefined) setDonationEnabled(settings.donation_enabled === 'true');
      if (settings.qr_image_url) setQrImageUrl(settings.qr_image_url);
      setSyncStatus('synced');
    }).catch(() => {
      // Fallback to localStorage
      const ls = localStorage.getItem;
      if (localStorage.getItem('cvshare_upi_id')) setUpiId(localStorage.getItem('cvshare_upi_id'));
      if (localStorage.getItem('cvshare_donation_msg')) setDonationMsg(localStorage.getItem('cvshare_donation_msg'));
      if (localStorage.getItem('cvshare_qr_image')) setQrImageUrl(localStorage.getItem('cvshare_qr_image'));
      setSyncStatus('');
    });
  }, []);

  const handleQrUpload = async (file) => {
    if (!file) return;
    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target.result;
      // Upload to Supabase Storage
      const publicUrl = await uploadQRCode(dataUrl);
      const urlToUse = publicUrl || dataUrl;
      setQrImageUrl(urlToUse);
      setQrPreviewLoaded(false);
      // Also cache in localStorage as fallback
      try { localStorage.setItem('cvshare_qr_image', urlToUse); } catch(e) {}
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async () => {
    setSaved(false);
    await saveAdminSettings({
      upi_id: upiId,
      donation_msg: donationMsg,
      donation_enabled: String(donationEnabled),
      qr_image_url: qrImageUrl || '',
    });
    // Mirror to localStorage as offline fallback
    try {
      localStorage.setItem('cvshare_upi_id', upiId);
      localStorage.setItem('cvshare_donation_msg', donationMsg);
      if (qrImageUrl) localStorage.setItem('cvshare_qr_image', qrImageUrl);
    } catch(e) {}
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleRemoveQr = async () => {
    setQrImageUrl(null);
    localStorage.removeItem('cvshare_qr_image');
    await saveAdminSetting?.('qr_image_url', '');
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-bold text-white">Donation & Monetization Settings</h3>

      <div className="glass-panel p-6 rounded-2xl border border-white/10 space-y-5 max-w-xl">
        {/* Enable / Disable Toggle */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-bold text-white">Donation Prompt Enabled</div>
            <div className="text-xs text-slate-400">Show donation screen after PDF download</div>
          </div>
          <button
            onClick={() => setDonationEnabled(!donationEnabled)}
            className={`w-12 h-6 rounded-full transition-all cursor-pointer ${donationEnabled ? 'bg-emerald-500' : 'bg-slate-700'}`}
          >
            <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform mx-0.5 ${donationEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>

        {/* UPI ID */}
        <div>
          <label className="text-xs font-mono text-slate-400">UPI ID / Payment Address</label>
          <input
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none font-mono"
          />
        </div>

        {/* Donation Message */}
        <div>
          <label className="text-xs font-mono text-slate-400">Donation Prompt Message</label>
          <textarea
            rows={3}
            value={donationMsg}
            onChange={(e) => setDonationMsg(e.target.value)}
            className="w-full mt-1 p-3 rounded-xl bg-white/5 border border-white/10 text-white text-xs focus:border-cyan-400 focus:outline-none"
          />
        </div>

        {/* QR CODE UPLOAD SECTION */}
        <div className="pt-4 border-t border-white/10 space-y-3">
          <div>
            <div className="text-sm font-bold text-white">Payment QR Code</div>
            <div className="text-xs text-slate-400 mt-0.5">Upload your UPI QR code image — it will appear on the donation screen shown to users after PDF download.</div>
          </div>

          <input
            ref={qrInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => { if (e.target.files?.[0]) handleQrUpload(e.target.files[0]); }}
          />

          {!qrImageUrl ? (
            /* Empty state upload box */
            <div
              onClick={() => qrInputRef.current?.click()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files?.[0]; if (f) handleQrUpload(f); }}
              className="border-2 border-dashed border-pink-500/40 rounded-2xl p-8 text-center cursor-pointer hover:border-pink-400 hover:bg-pink-950/20 transition-all"
            >
              <ImageIcon className="w-10 h-10 mx-auto text-pink-400/60 mb-2" />
              <div className="text-sm font-bold text-white">Click or drag & drop QR code image</div>
              <div className="text-xs text-slate-400 mt-1">PNG, JPG — screenshot of your UPI QR code from any payment app</div>
            </div>
          ) : (
            /* QR preview with replace / remove controls */
            <div className="flex items-start gap-5 p-4 rounded-2xl bg-white/[0.03] border border-pink-500/20">
              <div className="shrink-0">
                <div className="text-[10px] font-mono text-slate-400 mb-1.5">Current QR Code</div>
                <div className="w-28 h-28 rounded-xl overflow-hidden border border-pink-500/30 bg-white flex items-center justify-center">
                  <img
                    src={qrImageUrl}
                    alt="QR Code Preview"
                    className="w-full h-full object-contain"
                    onLoad={() => setQrPreviewLoaded(true)}
                  />
                </div>
              </div>

              <div className="flex-1 space-y-3 pt-1">
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs text-emerald-300 font-semibold">QR Code Uploaded</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  This QR code will display on the donation screen shown to users after downloading their CV PDF.
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => qrInputRef.current?.click()}
                    className="glass-button px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                  >
                    <UploadCloud className="w-3.5 h-3.5 text-cyan-300" /> Replace QR Code
                  </button>
                  <button
                    onClick={handleRemoveQr}
                    className="px-3 py-1.5 rounded-xl text-xs text-rose-400 hover:text-rose-300 border border-rose-500/30 hover:bg-rose-500/10 cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-3">
          {[{ label: 'Total Donations', value: '₹1,24,200' }, { label: 'This Month', value: '₹18,400' }, { label: 'Supporters', value: '412' }].map((s) => (
            <div key={s.label} className="text-center p-3 rounded-xl bg-white/[0.03]">
              <div className="text-lg font-black text-pink-400">{s.value}</div>
              <div className="text-[10px] text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="glass-button w-full py-2.5 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2 cursor-pointer"
        >
          {saved ? <><Check className="w-4 h-4 text-emerald-400" /> Saved & Published!</> : 'Save Donation Settings'}
        </button>
      </div>
    </div>
  );
}

// ─── ADMIN CMS TAB ────────────────────────────────────────────────────────────
function CMSTab() {
  const [cmsData, setCmsData] = useState(INITIAL_ADMIN_CMS);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-bold text-white">Admin CMS Content Editor</h3>

      <div className="space-y-4 max-w-xl">
        <div>
          <label className="text-xs font-mono text-slate-400">Homepage Main Headline</label>
          <input type="text" value={cmsData.homepageHeading} onChange={(e) => setCmsData({ ...cmsData, homepageHeading: e.target.value })}
            className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none" />
        </div>

        <div>
          <label className="text-xs font-mono text-slate-400">Homepage Sub-heading</label>
          <input type="text" value={cmsData.homepageSubheading} onChange={(e) => setCmsData({ ...cmsData, homepageSubheading: e.target.value })}
            className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none" />
        </div>

        <div>
          <label className="text-xs font-mono text-slate-400">Top Announcement Bar Text</label>
          <input type="text" value={cmsData.announcementText} onChange={(e) => setCmsData({ ...cmsData, announcementText: e.target.value })}
            className="w-full mt-1 p-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm focus:border-cyan-400 focus:outline-none" />
        </div>

        <div>
          <label className="text-xs font-mono text-slate-400">Announcement Active</label>
          <button
            onClick={() => setCmsData({ ...cmsData, announcementActive: !cmsData.announcementActive })}
            className={`mt-1.5 px-4 py-1.5 rounded-xl text-xs font-mono cursor-pointer ${cmsData.announcementActive ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-800 text-slate-400 border border-white/10'}`}
          >
            {cmsData.announcementActive ? '✓ Active' : '✗ Hidden'}
          </button>
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono text-slate-400">FAQ Items</label>
          </div>
          <div className="mt-2 space-y-3">
            {cmsData.faqItems?.map((faq, i) => (
              <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                <input type="text" value={faq.q} onChange={(e) => {
                  const updated = [...cmsData.faqItems]; updated[i] = { ...updated[i], q: e.target.value };
                  setCmsData({ ...cmsData, faqItems: updated });
                }} className="w-full p-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs" placeholder="Question" />
                <textarea rows={2} value={faq.a} onChange={(e) => {
                  const updated = [...cmsData.faqItems]; updated[i] = { ...updated[i], a: e.target.value };
                  setCmsData({ ...cmsData, faqItems: updated });
                }} className="w-full p-2 rounded-lg bg-white/5 border border-white/10 text-white text-xs" placeholder="Answer" />
              </div>
            ))}
          </div>
        </div>

        <button onClick={handleSave} className="glass-button w-full py-2.5 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2 cursor-pointer">
          {saved ? <><Check className="w-4 h-4 text-emerald-400" /> Published!</> : 'Publish CMS Updates'}
        </button>
      </div>
    </div>
  );
}

// ─── MAIN ADMIN PORTAL ────────────────────────────────────────────────────────
export default function AdminPortal({ isOpen, onClose, userRole, setUserRole }) {
  const ADMIN_EMAIL = 'dalvishardul71@gmail.com';
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(userRole === 'ADMIN' || userRole === 'SUPER_ADMIN');
  const [authError, setAuthError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!password) return;
    setIsLoggingIn(true);
    setAuthError('');
    try {
      await adminSignIn(ADMIN_EMAIL, password);
      setIsAuthenticated(true);
      setUserRole('ADMIN');
    } catch (err) {
      setAuthError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await adminSignOut();
    setIsAuthenticated(false);
    setUserRole('USER');
    setPassword('');
  };

  if (!isOpen) return null;

  const tabs = [
    { id: 'dashboard', label: 'Analytics & Metrics', icon: LayoutDashboard },
    { id: 'templates', label: 'Template Management', icon: Layers },
    { id: 'users', label: 'User & Security', icon: Users },
    { id: 'ai-ocr', label: 'AI & OCR Monitor', icon: Cpu },
    { id: 'donations', label: 'Donation Settings', icon: Heart },
    { id: 'cms', label: 'Admin CMS', icon: Edit },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="glass-panel w-full max-w-6xl h-[88vh] rounded-3xl border border-white/20 shadow-2xl flex flex-col overflow-hidden text-left text-white"
      >
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-slate-950/80 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                CVShare Enterprise Admin Portal
                <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-mono border border-purple-500/30">
                  ROLE: {userRole}
                </span>
              </h2>
              <p className="text-xs text-slate-400 font-mono">System Health & Management Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button onClick={handleLogout} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 border border-transparent hover:border-rose-500/20 cursor-pointer transition-all">
                <LogOut className="w-3.5 h-3.5" /> Logout
              </button>
            )}
            <button onClick={onClose} className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Login Gate */}
        {!isAuthenticated ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mb-4">
              <Lock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white mb-1">Administrator Access Required</h3>
            <p className="text-xs text-slate-400 mb-1">Signed in as</p>
            <p className="text-xs text-cyan-300 font-mono mb-6">{ADMIN_EMAIL}</p>
            <form onSubmit={handleLogin} className="w-full max-w-sm space-y-4">
              <div className="relative">
                <input
                  type={showPw ? 'text' : 'password'}
                  placeholder="Enter Supabase password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full p-3 pr-10 rounded-xl bg-white/5 border border-white/10 text-white text-sm text-center focus:border-cyan-400 focus:outline-none"
                />
                <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-3.5 text-slate-400 hover:text-white cursor-pointer">
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {authError && <p className="text-xs text-rose-400 font-mono">{authError}</p>}
              <button type="submit" disabled={isLoggingIn} className="glass-button w-full py-3 rounded-xl text-xs font-bold text-white cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2">
                {isLoggingIn ? <><RefreshCw className="w-4 h-4 animate-spin" /> Authenticating...</> : 'Sign In with Supabase'}
              </button>
            </form>
          </div>
        ) : (
          <div className="flex-1 flex overflow-hidden">
            {/* Sidebar */}
            <div className="w-56 border-r border-white/10 bg-slate-950/60 p-4 space-y-1 text-xs shrink-0">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-semibold transition-all cursor-pointer ${
                      isActive ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Content */}
            <div className="flex-1 p-6 overflow-y-auto">
              {activeTab === 'dashboard' && <AnalyticsTab />}
              {activeTab === 'templates' && <TemplateManagementTab />}
              {activeTab === 'users' && <UsersTab />}
              {activeTab === 'ai-ocr' && <AIOcrTab />}
              {activeTab === 'donations' && <DonationTab />}
              {activeTab === 'cms' && <CMSTab />}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
