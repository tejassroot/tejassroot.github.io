import React, { useState } from 'react';
import { ArrowUpRight, Copy, Check, Mail, MapPin, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';
import { MagneticWrapper, Reveal, SpotlightCard } from './motion/MotionPrimitives';
import { personalInfo } from '../data/portfolioData';

interface ContactProps {
  onOpenResume: () => void;
}

export const Contact: React.FC<ContactProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 relative z-10 bg-[#070709]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SpotlightCard accentColor="rgba(52, 211, 153, 0.1)">
            <div className="p-8 sm:p-12 lg:p-16 space-y-10">

              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-500">
                  08 / Contact
                </span>
                <span className="inline-flex items-center gap-2 text-xs font-mono text-zinc-300">
                  <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{personalInfo.location}</span>
                </span>
              </div>

              <div className="space-y-4 max-w-3xl">
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-white tracking-[-0.03em] leading-[1.04]">
                  Let&apos;s Secure Things{' '}
                  <span className="text-titanium">Together.</span>
                </h2>
                <p className="text-base sm:text-lg text-zinc-400 leading-relaxed">
                  Open to penetration testing opportunities, security research collaborations and cybersecurity discussions.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <MagneticWrapper>
                  <a
                    href={`mailto:${personalInfo.email}?subject=Security%20Inquiry%20%E2%80%94%20Tejas%20Thorat`}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 font-semibold text-sm transition shadow-[0_0_28px_-8px_rgba(255,255,255,0.45)] cursor-pointer group"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send Email</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </MagneticWrapper>

                <MagneticWrapper>
                  <a
                    href={personalInfo.resumeUrl}
                    download="Tejas_Thorat_Resume.pdf"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#111115] hover:bg-[#18181e] text-white border border-white/12 hover:border-white/25 font-medium text-sm transition cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-emerald-400" />
                    <span>Download Resume</span>
                  </a>
                </MagneticWrapper>

                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-transparent hover:bg-white/[0.04] text-zinc-300 hover:text-white border border-white/[0.08] font-mono text-xs transition cursor-pointer"
                >
                  <span>Preview Resume</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="pt-8 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                <div className="p-4 rounded-xl bg-black/40 border border-white/[0.08] hover:border-white/20 transition-colors space-y-2">
                  <div className="text-[11px] text-zinc-500 font-mono flex items-center justify-between">
                    <span>EMAIL</span>
                    <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-zinc-200 hover:text-white transition-colors truncate text-xs font-mono"
                    >
                      {personalInfo.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="text-zinc-400 hover:text-white transition-colors cursor-pointer p-1 shrink-0"
                      aria-label="Copy email address"
                      title="Copy Email"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-black/40 border border-white/[0.08] hover:border-white/20 transition-colors space-y-2 group block"
                >
                  <div className="text-[11px] text-zinc-500 font-mono flex items-center justify-between">
                    <span>LINKEDIN</span>
                    <LinkedinIcon className="w-3.5 h-3.5 text-zinc-300" />
                  </div>
                  <div className="text-zinc-200 group-hover:text-white transition-colors truncate text-xs font-mono flex items-center justify-between gap-1">
                    <span>in/tejas-thorat</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-colors shrink-0" />
                  </div>
                </a>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-black/40 border border-white/[0.08] hover:border-white/20 transition-colors space-y-2 group block"
                >
                  <div className="text-[11px] text-zinc-500 font-mono flex items-center justify-between">
                    <span>GITHUB</span>
                    <GithubIcon className="w-3.5 h-3.5 text-zinc-300" />
                  </div>
                  <div className="text-zinc-200 group-hover:text-white transition-colors truncate text-xs font-mono flex items-center justify-between gap-1">
                    <span>github.com/tejassroot</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-colors shrink-0" />
                  </div>
                </a>

                <a
                  href={personalInfo.resumeUrl}
                  download="Tejas_Thorat_Resume.pdf"
                  className="p-4 rounded-xl bg-black/40 border border-white/[0.08] hover:border-white/20 transition-colors space-y-2 group block"
                >
                  <div className="text-[11px] text-zinc-500 font-mono flex items-center justify-between">
                    <span>RESUME</span>
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                  </div>
                  <div className="text-zinc-200 group-hover:text-white transition-colors truncate text-xs font-mono flex items-center justify-between gap-1">
                    <span>Tejas_Thorat_Resume.pdf</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-colors shrink-0" />
                  </div>
                </a>

              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </section>
  );
};
