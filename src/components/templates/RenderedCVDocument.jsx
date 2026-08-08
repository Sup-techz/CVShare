import React from 'react';
import { Edit3 } from 'lucide-react';

export default function RenderedCVDocument({ cvData = {}, activeTemplate = 'ats-friendly', onSectionClick, isInteractive = false }) {
  const p = cvData?.personalInfo || {};
  const exp = Array.isArray(cvData?.experience) ? cvData.experience : [];
  const edu = Array.isArray(cvData?.education) ? cvData.education : [];
  const proj = Array.isArray(cvData?.projects) ? cvData.projects : [];
  const skills = Array.isArray(cvData?.skills) ? cvData.skills : [];
  const certs = Array.isArray(cvData?.certifications) ? cvData.certifications : [];

  const safeTemplate = activeTemplate || 'ats-friendly';

  // 1. TEMPLATE: EXECUTIVE LEADERSHIP (executive-suite)
  if (safeTemplate === 'executive-suite') {
    return (
      <div
        id="cv-printable-document"
        style={{
          backgroundColor: '#0f172a',
          color: '#f8fafc',
          borderRadius: '16px',
          padding: '40px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
          border: '1px solid #a855f7',
          fontFamily: 'serif',
          textAlign: 'left',
          position: 'relative'
        }}
      >
        {/* Executive Header Banner */}
        <div
          style={{
            background: 'linear-[#2e1065] linear-gradient(90deg, #3b0764 0%, #0f172a 100%)',
            padding: '24px',
            borderRadius: '16px',
            borderLeft: '8px solid #c084fc',
            marginBottom: '28px'
          }}
        >
          <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#ffffff', margin: 0, letterSpacing: '-0.5px' }}>
            {p.fullName || 'Alex V. Mercer'}
          </h1>
          <p style={{ fontSize: '13px', fontFamily: 'sans-serif', fontWeight: '700', color: '#d8b4fe', margin: '6px 0 0 0', textTransform: 'uppercase', letterSpacing: '2px' }}>
            {p.jobTitle || 'Executive Lead'}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '12px', fontFamily: 'monospace', color: '#cbd5e1', marginTop: '10px' }}>
            <span>{p.email}</span> • <span>{p.phone}</span> • <span>{p.location}</span>
          </div>
          {p.summary && (
            <p style={{ fontSize: '12px', fontFamily: 'sans-serif', color: '#e2e8f0', marginTop: '14px', lineHeight: '1.6', borderTop: '1px solid rgba(192, 132, 252, 0.2)', paddingTop: '10px' }}>
              {p.summary}
            </p>
          )}
        </div>

        {/* Executive Leadership & Experience */}
        {exp.length > 0 && (
          <div style={{ marginBottom: '24px', fontFamily: 'sans-serif' }}>
            <h2 style={{ fontSize: '12px', fontFamily: 'serif', fontWeight: '700', color: '#d8b4fe', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid rgba(192, 132, 252, 0.3)', paddingBottom: '6px', marginBottom: '16px' }}>
              Executive Leadership & Experience
            </h2>
            {exp.map((e, idx) => (
              <div key={e?.id || idx} style={{ marginBottom: '18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: '700', fontSize: '15px', color: '#ffffff' }}>
                  <span>{e?.role}</span>
                  <span style={{ fontSize: '12px', fontFamily: 'monospace', color: '#d8b4fe' }}>{e?.startDate}</span>
                </div>
                <div style={{ fontSize: '13px', fontWeight: '600', color: '#c084fc', marginBottom: '4px' }}>{e?.company}</div>
                {e?.description && <p style={{ fontSize: '12px', color: '#cbd5e1', margin: '4px 0', lineHeight: '1.5' }}>{e.description}</p>}
                {Array.isArray(e?.achievements) && (
                  <ul style={{ paddingLeft: '18px', margin: '6px 0 0 0', fontSize: '12px', color: '#cbd5e1' }}>
                    {e.achievements.map((ach, i) => (
                      <li key={i} style={{ marginBottom: '2px' }}>{ach}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Education & Skills */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', fontFamily: 'sans-serif' }}>
          {edu.length > 0 && (
            <div>
              <h2 style={{ fontSize: '12px', fontFamily: 'serif', fontWeight: '700', color: '#d8b4fe', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid rgba(192, 132, 252, 0.3)', paddingBottom: '6px', marginBottom: '12px' }}>
                Education
              </h2>
              {edu.map((ed, idx) => (
                <div key={ed?.id || idx} style={{ marginBottom: '8px' }}>
                  <div style={{ fontWeight: '700', color: '#ffffff', fontSize: '13px' }}>{ed?.degree}</div>
                  <div style={{ fontSize: '12px', color: '#cbd5e1' }}>{ed?.institution} ({ed?.graduationYear})</div>
                </div>
              ))}
            </div>
          )}

          {skills.length > 0 && (
            <div>
              <h2 style={{ fontSize: '12px', fontFamily: 'serif', fontWeight: '700', color: '#d8b4fe', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid rgba(192, 132, 252, 0.3)', paddingBottom: '6px', marginBottom: '12px' }}>
                Core Competencies
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {skills.flatMap((s) => s?.items || []).map((item, idx) => (
                  <span key={idx} style={{ padding: '3px 8px', backgroundColor: 'rgba(192, 132, 252, 0.15)', border: '1px solid rgba(192, 132, 252, 0.3)', fontSize: '11px', color: '#e9d5ff', borderRadius: '4px', fontFamily: 'monospace' }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // 2. TEMPLATE: FUTURISTIC CYBER TECH (futuristic-tech)
  if (safeTemplate === 'futuristic-tech') {
    return (
      <div
        id="cv-printable-document"
        style={{
          backgroundColor: '#020617',
          color: '#f1f5f9',
          borderRadius: '16px',
          padding: '40px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
          border: '1px solid rgba(6, 182, 212, 0.4)',
          fontFamily: 'monospace',
          textAlign: 'left',
          position: 'relative'
        }}
      >
        <div style={{ height: '8px', marginTop: '-40px', marginLeft: '-40px', marginRight: '-40px', marginBottom: '24px', background: 'linear-gradient(90deg, #06b6d4 0%, #6366f1 50%, #a855f7 100%)' }} />

        <div style={{ borderBottom: '1px solid rgba(6, 182, 212, 0.4)', paddingBottom: '16px', marginBottom: '24px' }}>
          <div style={{ fontSize: '10px', color: '#22d3ee' }}>// CANDIDATE_PROFILE</div>
          <h1 style={{ fontSize: '32px', fontWeight: '900', color: '#ffffff', margin: '4px 0 0 0' }}>{p.fullName || 'Alex V. Mercer'}</h1>
          <p style={{ fontSize: '13px', fontWeight: '700', color: '#c084fc', margin: '4px 0 0 0' }}>{p.jobTitle || 'AI Architect'}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '11px', color: '#94a3b8', marginTop: '8px' }}>
            <span>{p.email}</span> | <span>{p.phone}</span> | <span>{p.location}</span>
          </div>
          {p.summary && <p style={{ fontSize: '12px', color: '#cbd5e1', marginTop: '12px', lineHeight: '1.6', fontFamily: 'sans-serif' }}>{p.summary}</p>}
        </div>

        {exp.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '12px', fontWeight: '700', color: '#22d3ee', letterSpacing: '2px', borderBottom: '1px solid rgba(6, 182, 212, 0.3)', paddingBottom: '4px', marginBottom: '14px' }}>
              // WORK_EXPERIENCE
            </h2>
            {exp.map((e, idx) => (
              <div key={e?.id || idx} style={{ marginBottom: '16px', fontFamily: 'sans-serif' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '14px', color: '#ffffff' }}>
                  <span>{e?.role}</span>
                  <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#22d3ee' }}>{e?.startDate}</span>
                </div>
                <div style={{ fontSize: '12px', fontFamily: 'monospace', color: '#c084fc', marginBottom: '4px' }}>{e?.company}</div>
                {e?.description && <p style={{ fontSize: '12px', color: '#cbd5e1', margin: 0 }}>{e.description}</p>}
              </div>
            ))}
          </div>
        )}

        {skills.length > 0 && (
          <div>
            <h2 style={{ fontSize: '12px', fontWeight: '700', color: '#c084fc', letterSpacing: '2px', borderBottom: '1px solid rgba(168, 85, 247, 0.3)', paddingBottom: '4px', marginBottom: '12px' }}>
              // TECH_STACK_MATRIX
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {skills.flatMap((s) => s?.items || []).map((item, idx) => (
                <span key={idx} style={{ padding: '4px 8px', backgroundColor: 'rgba(6, 182, 212, 0.15)', border: '1px solid rgba(6, 182, 212, 0.4)', fontSize: '11px', color: '#67e8f9', borderRadius: '4px' }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // 3. TEMPLATE: LIQUID GLASS CREATIVE (creative-glass)
  if (safeTemplate === 'creative-glass') {
    return (
      <div
        id="cv-printable-document"
        style={{
          backgroundColor: '#090d16',
          color: '#f8fafc',
          borderRadius: '16px',
          padding: '40px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.6)',
          border: '1px solid #ec4899',
          fontFamily: 'sans-serif',
          textAlign: 'left'
        }}
      >
        <div style={{ height: '8px', marginTop: '-40px', marginLeft: '-40px', marginRight: '-40px', marginBottom: '24px', background: 'linear-gradient(90deg, #ec4899 0%, #a855f7 50%, #6366f1 100%)' }} />

        <div style={{ borderBottom: '1px solid rgba(236, 72, 153, 0.3)', paddingBottom: '16px', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '900', color: '#f472b6', margin: 0 }}>{p.fullName || 'Alex V. Mercer'}</h1>
          <p style={{ fontSize: '13px', fontWeight: '700', color: '#f0abfc', margin: '4px 0 0 0' }}>{p.jobTitle || 'Creative Director'}</p>
          <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '6px' }}>{p.email} • {p.phone} • {p.location}</div>
          {p.summary && <p style={{ fontSize: '12px', color: '#cbd5e1', marginTop: '12px', lineHeight: '1.6' }}>{p.summary}</p>}
        </div>

        {exp.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '12px', fontWeight: '700', color: '#f472b6', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid rgba(236, 72, 153, 0.3)', paddingBottom: '4px', marginBottom: '14px' }}>
              Creative Work & Experience
            </h2>
            {exp.map((e, idx) => (
              <div key={e?.id || idx} style={{ padding: '14px', borderRadius: '12px', backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(236, 72, 153, 0.2)', marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '14px', color: '#ffffff' }}>
                  <span>{e?.role}</span>
                  <span style={{ fontSize: '11px', color: '#f472b6' }}>{e?.startDate}</span>
                </div>
                <div style={{ fontSize: '12px', color: '#f0abfc' }}>{e?.company}</div>
                {e?.description && <p style={{ fontSize: '12px', color: '#cbd5e1', marginTop: '4px' }}>{e.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // 4. TEMPLATE: ACADEMIC SCHOLAR (academic-scholar)
  if (safeTemplate === 'academic-scholar') {
    return (
      <div
        id="cv-printable-document"
        style={{
          backgroundColor: '#ffffff',
          color: '#0f172a',
          borderRadius: '16px',
          padding: '40px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
          border: '2px solid #047857',
          fontFamily: 'serif',
          textAlign: 'center'
        }}
      >
        <div style={{ borderBottom: '2px solid #047857', paddingBottom: '16px', marginBottom: '24px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#0f172a', margin: 0 }}>{p.fullName || 'Alex V. Mercer'}</h1>
          <p style={{ fontSize: '14px', fontWeight: '700', color: '#047857', margin: '4px 0 0 0' }}>{p.jobTitle || 'Research Scholar'}</p>
          <div style={{ fontSize: '12px', color: '#475569', marginTop: '8px', fontFamily: 'monospace' }}>{p.email} • {p.phone} • {p.location}</div>
        </div>
        {p.summary && <p style={{ fontSize: '12px', color: '#334155', textAlign: 'left', lineHeight: '1.6', marginBottom: '20px' }}>{p.summary}</p>}

        {exp.length > 0 && (
          <div style={{ textAlign: 'left', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '12px', fontWeight: '700', color: '#065f46', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid #047857', paddingBottom: '4px', marginBottom: '14px' }}>
              Research & Appointments
            </h2>
            {exp.map((e, idx) => (
              <div key={e?.id || idx} style={{ marginBottom: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '14px', color: '#0f172a' }}>
                  <span>{e?.role}</span>
                  <span style={{ fontSize: '11px', fontFamily: 'monospace' }}>{e?.startDate}</span>
                </div>
                <div style={{ fontSize: '12px', color: '#047857' }}>{e?.company}</div>
                {e?.description && <p style={{ fontSize: '12px', color: '#334155', marginTop: '4px' }}>{e.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // 5. TEMPLATE: ATS FRIENDLY (ats-friendly)
  if (safeTemplate === 'ats-friendly') {
    return (
      <div
        id="cv-printable-document"
        style={{
          backgroundColor: '#ffffff',
          color: '#0f172a',
          borderRadius: '16px',
          padding: '40px',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
          border: '1px solid #cbd5e1',
          fontFamily: 'sans-serif',
          textAlign: 'left'
        }}
      >
        <div style={{ height: '10px', marginTop: '-40px', marginLeft: '-40px', marginRight: '-40px', marginBottom: '24px', backgroundColor: '#0369a1' }} />
        <div style={{ borderBottom: '2px solid #0369a1', paddingBottom: '16px', marginBottom: '20px' }}>
          <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#0f172a', margin: 0 }}>{p.fullName || 'Alex V. Mercer'}</h1>
          <p style={{ fontSize: '13px', fontWeight: '700', color: '#0369a1', textTransform: 'uppercase', letterSpacing: '1px', margin: '4px 0 0 0' }}>{p.jobTitle}</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '11px', color: '#475569', marginTop: '8px', fontFamily: 'monospace' }}>
            <span>{p.email}</span> • <span>{p.phone}</span> • <span>{p.location}</span>
          </div>
          {p.summary && <p style={{ fontSize: '12px', color: '#334155', marginTop: '12px', lineHeight: '1.6' }}>{p.summary}</p>}
        </div>

        {exp.length > 0 && (
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '12px', fontWeight: '700', color: '#0c4a6e', textTransform: 'uppercase', letterSpacing: '1.5px', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '14px' }}>
              Professional Experience
            </h2>
            {exp.map((e, idx) => (
              <div key={e?.id || idx} style={{ marginBottom: '14px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '14px', color: '#0f172a' }}>
                  <span>{e?.role}</span>
                  <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#64748b' }}>{e?.startDate}</span>
                </div>
                <div style={{ fontSize: '12px', fontWeight: '600', color: '#0369a1' }}>{e?.company}</div>
                {e?.description && <p style={{ fontSize: '12px', color: '#334155', margin: '4px 0' }}>{e.description}</p>}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // DEFAULT TEMPLATE: SPATIAL MINIMALIST (spatial-minimal)
  return (
    <div
      id="cv-printable-document"
      style={{
        backgroundColor: '#0f172a',
        color: '#f8fafc',
        borderRadius: '16px',
        padding: '40px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        border: '1px solid #38bdf8',
        fontFamily: 'sans-serif',
        textAlign: 'left'
      }}
    >
      <div style={{ height: '8px', marginTop: '-40px', marginLeft: '-40px', marginRight: '-40px', marginBottom: '24px', backgroundColor: '#38bdf8' }} />
      <div style={{ borderBottom: '1px solid rgba(56, 189, 248, 0.3)', paddingBottom: '16px', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '900', color: '#ffffff', margin: 0 }}>{p.fullName || 'Alex V. Mercer'}</h1>
        <p style={{ fontSize: '13px', fontWeight: '700', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '1.5px', margin: '4px 0 0 0' }}>{p.jobTitle}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '11px', color: '#94a3b8', marginTop: '8px', fontFamily: 'monospace' }}>
          <span>{p.email}</span> • <span>{p.phone}</span> • <span>{p.location}</span>
        </div>
        {p.summary && <p style={{ fontSize: '12px', color: '#cbd5e1', marginTop: '12px', lineHeight: '1.6' }}>{p.summary}</p>}
      </div>

      {exp.length > 0 && (
        <div style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '12px', fontWeight: '700', color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '2px', borderBottom: '1px solid rgba(56, 189, 248, 0.3)', paddingBottom: '4px', marginBottom: '14px' }}>
            Experience & Achievements
          </h2>
          {exp.map((e, idx) => (
            <div key={e?.id || idx} style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '14px', color: '#ffffff' }}>
                <span>{e?.role}</span>
                <span style={{ fontSize: '11px', fontFamily: 'monospace', color: '#38bdf8' }}>{e?.startDate}</span>
              </div>
              <div style={{ fontSize: '12px', color: '#7dd3fc' }}>{e?.company}</div>
              {e?.description && <p style={{ fontSize: '12px', color: '#cbd5e1', marginTop: '4px' }}>{e.description}</p>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
