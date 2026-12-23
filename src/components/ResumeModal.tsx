import React, { useState, useEffect } from 'react';
import { X, Printer, Copy, Check, Download } from 'lucide-react';
import {
  personalInfo,
  experienceData,
  expertiseData,
  toolsData,
  certificationsData,
  educationData,
  achievementsData,
} from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const plainText = `
${personalInfo.name}
${personalInfo.role}
Location: ${personalInfo.location}
Availability: ${personalInfo.availability}
Email: ${personalInfo.email}
LinkedIn: ${personalInfo.linkedin} | GitHub: ${personalInfo.github}

==================================================
SUMMARY
==================================================
${personalInfo.intro}

==================================================
ACHIEVEMENTS & RECOGNITION
==================================================
${achievementsData.map((a) => `• ${a.title} — ${a.highlight}: ${a.subtitle}`).join('\n')}

==================================================
EXPERIENCE
==================================================
${experienceData
  .map(
    (exp) =>
      `${exp.role} — ${exp.company} (${exp.period})\nLocation: ${exp.location}\n${exp.responsibilities
        .map((r) => `• ${r}`)
        .join('\n')}`
  )
  .join('\n\n')}

==================================================
CORE EXPERTISE
==================================================
${expertiseData.map((c) => `• ${c.title}: ${c.items.join(', ')}`).join('\n')}

==================================================
TOOLS & TECHNOLOGIES
==================================================
${toolsData.map((t) => t.name).join(', ')}

==================================================
CERTIFICATIONS
==================================================
${certificationsData.map((c) => `• ${c.title} — ${c.issuer}`).join('\n')}

==================================================
EDUCATION
==================================================
${educationData.map((e) => `• ${e.degree} — ${e.institution} (${e.status})`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(plainText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xl p-4 sm:p-6 overflow-y-auto print-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#0c0c10] border border-white/12 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-zinc-200 font-sans print-sheet"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 sm:px-6 py-3.5 bg-[#070709] border-b border-white/[0.08] flex items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span className="font-mono text-xs tracking-wider text-white font-semibold truncate">
              Tejas_Thorat_Resume.pdf
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={personalInfo.resumeUrl}
              download="Tejas_Thorat_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-semibold bg-white text-zinc-950 hover:bg-zinc-200 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-medium bg-white/[0.04] text-white border border-white/12 hover:border-white/30 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-zinc-300" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono text-zinc-300 hover:text-white border border-white/10 hover:border-white/25 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Copy ATS</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-zinc-400 hover:text-white border border-white/10 transition-colors cursor-pointer"
              aria-label="Close resume modal"
              title="Close [Esc]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-zinc-200 print-document bg-[#070709]">

          <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1">
              <h1 className="text-3xl font-display font-bold text-white tracking-tight">
                {personalInfo.displayName}
              </h1>
              <p className="text-emerald-400 font-mono text-xs sm:text-sm font-semibold">
                {personalInfo.role}
              </p>
              <p className="text-xs text-zinc-400">{personalInfo.availability}</p>
            </div>

            <div className="text-xs font-mono text-zinc-400 space-y-1 sm:text-right">
              <div>{personalInfo.location}</div>
              <div>{personalInfo.email}</div>
              <div>{personalInfo.linkedin}</div>
              <div>{personalInfo.github}</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
              Summary
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">{personalInfo.intro}</p>
          </div>

          <div className="space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
              Achievements &amp; Recognition
            </div>
            <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300">
              {achievementsData.map((a) => (
                <li key={a.id} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-mono">•</span>
                  <span>
                    <strong className="text-white">{a.title}</strong> — {a.highlight} ({a.subtitle})
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
              Professional Experience
            </div>

            {experienceData.map((exp, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <span className="font-bold text-white text-base">{exp.role}</span>
                    <span className="text-zinc-400 font-mono text-xs"> — {exp.company}</span>
                  </div>
                  <span className="text-xs font-mono text-emerald-400">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-300 pl-2">
                  {exp.responsibilities.map((r, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2">
                      <span className="text-zinc-500 font-mono">—</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
              Core Expertise &amp; Tools
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {expertiseData.map((cat) => (
                <div key={cat.id} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-1">
                  <span className="font-mono font-semibold text-white">{cat.title}:</span>
                  <p className="text-zinc-400 leading-relaxed">{cat.items.join(', ')}</p>
                </div>
              ))}
            </div>
            <p className="text-xs font-mono text-zinc-300 pt-1">
              Tools: {toolsData.map((t) => t.name).join(' • ')}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4 border-t border-white/10">
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
                Certifications
              </div>
              <ul className="space-y-1.5 text-xs text-zinc-300 font-mono">
                {certificationsData.map((c) => (
                  <li key={c.title}>
                    • {c.title} ({c.issuer})
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-zinc-500 font-semibold">
                Education
              </div>
              <ul className="space-y-2 text-xs text-zinc-300">
                {educationData.map((e) => (
                  <li key={e.degree}>
                    <div className="font-semibold text-white">{e.degree}</div>
                    <div className="text-zinc-400 font-mono text-[11px]">
                      {e.institution} — {e.status}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
