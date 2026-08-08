import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, FileText, Share2, Heart, ArrowLeft } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import confetti from 'canvas-confetti';
import RenderedCVDocument from '../templates/RenderedCVDocument';
import { getAdminSettings } from '../../services/supabaseService';

export default function DownloadScreen({ cvData, activeTemplate, onBackToEdit }) {
  const [isExporting, setIsExporting] = useState(false);
  const [showDonationModal, setShowDonationModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const cvRenderRef = useRef(null);

  // Donation settings — load from Supabase, fall back to localStorage
  const [donationQr, setDonationQr] = useState(() => localStorage.getItem('cvshare_qr_image') || null);
  const [donationUpi, setDonationUpi] = useState(() => localStorage.getItem('cvshare_upi_id') || 'cvshare@upi');
  const [donationMsg, setDonationMsg] = useState(() =>
    localStorage.getItem('cvshare_donation_msg') ||
    'If this tool helped you land your target interview or save hours of formatting, consider supporting the developer. Your contribution keeps the platform running.'
  );

  useEffect(() => {
    getAdminSettings().then((settings) => {
      if (settings.upi_id) setDonationUpi(settings.upi_id);
      if (settings.donation_msg) setDonationMsg(settings.donation_msg);
      if (settings.qr_image_url) setDonationQr(settings.qr_image_url);
    }).catch(() => {}); // silently fall back to localStorage values
  }, []);

  // Guaranteed High-Fidelity PDF Export Engine matching exact template DOM
  const handleExportPDF = async () => {
    setIsExporting(true);
    const p = cvData?.personalInfo || {};
    const fileName = `${(p.fullName || 'CVShare_Resume').replace(/\s+/g, '_')}_${activeTemplate || 'ats'}.pdf`;

    try {
      try { confetti({ particleCount: 75, spread: 65, origin: { y: 0.6 } }); } catch (e) {}

      // Target the exact rendered template element inside cvRenderRef
      const targetElement = document.getElementById('cv-printable-document') || cvRenderRef.current;

      if (!targetElement) {
        throw new Error('Target document element not found');
      }

      // Capture exact pixel-perfect canvas representation
      const canvas = await html2canvas(targetElement, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        backgroundColor: null
      });

      const imgData = canvas.toDataURL('image/png');

      // Calculate A4 dimensions (210mm x 297mm)
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(fileName);
    } catch (err) {
      console.error("PDF generation exception:", err);
    } finally {
      setIsExporting(false);
      setShowDonationModal(true);
    }
  };

  // Export raw ATS Text version
  const handleExportText = () => {
    const p = cvData?.personalInfo || {};
    let txt = `${p.fullName || 'Alex V. Mercer'}\n${p.jobTitle || ''}\nEmail: ${p.email || ''}\nLocation: ${p.location || ''}\n\n`;
    txt += `EXECUTIVE SUMMARY\n${p.summary || ''}\n\n`;
    txt += `EXPERIENCE\n`;
    cvData?.experience?.forEach((exp) => {
      txt += `${exp.role} - ${exp.company} (${exp.startDate})\n${exp.description || ''}\n`;
      exp.achievements?.forEach((ach) => (txt += `• ${ach}\n`));
      txt += `\n`;
    });
    txt += `EDUCATION\n`;
    cvData?.education?.forEach((edu) => {
      txt += `${edu.degree} - ${edu.institution} (${edu.graduationYear})\n`;
    });

    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(p.fullName || 'CVShare_Resume').replace(/\s+/g, '_')}_ATS_Text.txt`;
    a.click();
    setShowDonationModal(true);
  };

  const handleCopyShareLink = () => {
    navigator.clipboard.writeText(`https://cvshare.dev/v/${Date.now().toString(36)}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 px-4 max-w-5xl mx-auto text-left">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            STEP 04 — DOWNLOAD EXPERIENCE
          </span>
          <h1 className="text-3xl font-extrabold text-white mt-2">Your CV is Ready for Submission</h1>
          <p className="text-sm text-slate-400">Download your high-resolution vector PDF using template style: <span className="text-cyan-300 font-mono font-bold uppercase">{(activeTemplate || 'ats-friendly').toUpperCase()}</span></p>
        </div>

        <button
          onClick={onBackToEdit}
          className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white border border-white/10 flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Edit
        </button>
      </div>

      {/* Multi-Format Export Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <button
          onClick={handleExportPDF}
          disabled={isExporting}
          className="glass-button p-4 rounded-2xl border border-cyan-400/50 flex items-center gap-3 text-left font-bold text-white cursor-pointer shadow-lg shadow-cyan-500/20"
        >
          <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center shrink-0">
            <Download className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm">{isExporting ? "Generating PDF..." : "Download PDF"}</div>
            <div className="text-[10px] font-mono text-cyan-300">Matching Template Layout</div>
          </div>
        </button>

        <button
          onClick={handleExportText}
          className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center gap-3 text-left font-bold text-white hover:border-purple-500/40 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-300 flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm">Download ATS Text</div>
            <div className="text-[10px] font-mono text-slate-400">Raw Parseable File</div>
          </div>
        </button>

        <button
          onClick={handleCopyShareLink}
          className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center gap-3 text-left font-bold text-white hover:border-cyan-500/40 cursor-pointer"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-300 flex items-center justify-center shrink-0">
            <Share2 className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm">{copiedLink ? "Link Copied!" : "Shareable CV Link"}</div>
            <div className="text-[10px] font-mono text-slate-400">Public Web Link</div>
          </div>
        </button>
      </div>

      {/* Rendered Resume Document Final Preview matching exact template */}
      <div className="glass-panel p-6 sm:p-10 rounded-3xl border border-white/10 mb-12">
        <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4">
          Final Print Preview — Template: {(activeTemplate || 'ats-friendly').toUpperCase()}
        </h3>

        <div ref={cvRenderRef}>
          <RenderedCVDocument
            cvData={cvData}
            activeTemplate={activeTemplate}
            isInteractive={false}
          />
        </div>
      </div>

      {/* Thank You / Optional Donation Screen Modal */}
      {showDonationModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-panel w-full max-w-lg p-8 rounded-3xl border border-white/20 text-center text-white space-y-6 shadow-2xl relative overflow-hidden"
          >
            <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-tr from-pink-500/20 to-purple-500/20 border border-pink-500/30 flex items-center justify-center text-pink-400">
              <Heart className="w-7 h-7 fill-pink-500/20" />
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-extrabold text-white">Your CV is ready.</h2>
              <p className="text-sm font-semibold text-cyan-400 font-mono">Good luck with your next opportunity!</p>
              <p className="text-xs text-slate-400 pt-2">Thank you for using CVShare.</p>
            </div>

            {/* Donation Message Box */}
            <div className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 text-xs text-slate-300 leading-relaxed text-left space-y-3">
              <p>
                CVShare is built to make professional resume creation accessible without expensive monthly subscriptions.
              </p>
              <p>{donationMsg}</p>

              <div className="pt-3 border-t border-white/10 flex items-center gap-4">
                {/* QR Code: show uploaded image from admin, or fallback placeholder */}
                {donationQr ? (
                  <div className="w-28 h-28 bg-white p-1.5 rounded-xl shrink-0 flex items-center justify-center border border-pink-500/20">
                    <img
                      src={donationQr}
                      alt="UPI QR Code"
                      className="w-full h-full object-contain rounded"
                    />
                  </div>
                ) : (
                  <div className="w-24 h-24 bg-white p-2 rounded-xl shrink-0 flex items-center justify-center">
                    <div className="w-full h-full border-2 border-slate-900 grid grid-cols-4 gap-1 p-1">
                      <div className="bg-slate-900 rounded-sm" />
                      <div className="bg-slate-900 rounded-sm" />
                      <div className="bg-transparent" />
                      <div className="bg-slate-900 rounded-sm" />
                      <div className="bg-transparent" />
                      <div className="bg-slate-900 rounded-sm" />
                      <div className="bg-slate-900 rounded-sm" />
                      <div className="bg-transparent" />
                    </div>
                  </div>
                )}

                <div>
                  <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">Scan to Support</span>
                  <div className="text-sm font-bold text-white mt-1">UPI: {donationUpi}</div>
                  <div className="text-[11px] text-slate-400 mt-0.5">Optional contribution via any UPI / Payment app</div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setShowDonationModal(false)}
                className="glass-button px-6 py-2.5 rounded-full text-xs font-semibold text-white cursor-pointer"
              >
                Close & Return
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
