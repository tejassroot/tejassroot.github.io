import React from 'react';
import { certificationsData, honorsData, educationData } from '../data/portfolioData';
import { Trophy, GraduationCap, CheckCircle2, Clock } from 'lucide-react';

export const Certifications: React.FC = () => {
  const inProgressCerts = certificationsData.filter(c => c.status === 'In Progress');
  const completedCerts = certificationsData.filter(c => c.status === 'Completed');

  return (
    <section id="certifications" className="py-20 sm:py-28 relative z-10 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono font-medium">
              <span>07</span>
              <span>•</span>
              <span>Credentials & Honors</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Certifications, CTF honors & forensics education.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md font-sans">
            Verified offensive credentials, red team & cloud certifications, cybersecurity honors, and formal digital forensics degree.
          </p>
        </div>

        {/* 12-Column Grid: Certifications (Cols 1-7) & Honors/Education (Cols 8-12) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Certifications Timeline (Cols 1-7) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Active Studies Group */}
            {inProgressCerts.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-indigo-400">
                  <Clock className="w-3.5 h-3.5 animate-spin" />
                  <span className="uppercase tracking-wider font-semibold">Active Studies & In-Progress</span>
                </div>

                <div className="space-y-3">
                  {inProgressCerts.map((cert, idx) => (
                    <div
                      key={idx}
                      className="bento-card p-5 space-y-2.5 border-indigo-500/20 hover:border-indigo-500/40 transition-all"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="text-base font-bold text-white font-display">
                          {cert.title}
                        </h4>
                        <span className="text-[10px] font-mono text-indigo-300 bg-indigo-500/10 px-2 py-0.5 rounded-full border border-indigo-500/20 uppercase tracking-wider font-semibold">
                          {cert.badgeCode}
                        </span>
                      </div>
                      <div className="text-xs font-mono text-zinc-400">
                        {cert.issuer} • {cert.date}
                      </div>
                      <p className="text-xs text-zinc-300 font-sans leading-relaxed font-light">
                        {cert.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Completed Credentials */}
            <div className={`space-y-3 ${inProgressCerts.length > 0 ? 'pt-4 border-t border-white/[0.06]' : ''}`}>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="uppercase tracking-wider font-semibold">Completed Offensive Credentials</span>
              </div>

              <div className="space-y-3">
                {completedCerts.map((cert, idx) => (
                  <div
                    key={idx}
                    className="bento-card p-5 space-y-2 hover:border-emerald-500/30 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-bold text-white font-display">
                        {cert.title}
                      </h4>
                      <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 uppercase tracking-wider font-semibold">
                        {cert.date}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-zinc-400">
                      {cert.issuer}
                    </div>
                    <p className="text-xs text-zinc-300 font-sans leading-relaxed font-light">
                      {cert.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Honors & Education (Cols 8-12) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* CTF Trophy Spotlight Card */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400">
                <Trophy className="w-3.5 h-3.5" />
                <span className="uppercase tracking-wider font-semibold">Competition Honors</span>
              </div>

              {honorsData.map((honor, idx) => (
                <div
                  key={idx}
                  className="bento-card p-6 space-y-3 border-amber-500/20 hover:border-amber-500/40 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-semibold">
                      1st Place Winner
                    </span>
                    <span className="text-xs font-mono text-zinc-500">
                      {honor.date}
                    </span>
                  </div>

                  <h4 className="text-xl font-display font-bold text-white">
                    {honor.title}
                  </h4>

                  <div className="text-xs font-mono text-zinc-400">
                    {honor.organization}
                  </div>

                  <p className="text-xs text-zinc-300 font-sans leading-relaxed font-light">
                    {honor.description}
                  </p>

                  <div className="pt-2 flex items-center justify-between text-xs font-mono text-amber-400">
                    <span>Rank: Top 1</span>
                    <span>Score: 183 Points</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Formal Education Card */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                <GraduationCap className="w-4 h-4 text-indigo-400" />
                <span className="uppercase tracking-wider font-semibold">Academic Foundation</span>
              </div>

              {educationData.map((edu, idx) => (
                <div
                  key={idx}
                  className="bento-card p-6 space-y-3 hover:border-indigo-500/30 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-indigo-400">
                      Higher Education
                    </span>
                    <span className="text-xs font-mono text-zinc-500">
                      {edu.period}
                    </span>
                  </div>

                  <h4 className="text-lg font-display font-bold text-white">
                    {edu.degree}
                  </h4>

                  <div className="text-xs font-mono text-zinc-400">
                    {edu.institution} • {edu.location}
                  </div>

                  {edu.details && (
                    <p className="text-xs text-zinc-300 font-sans leading-relaxed font-light">
                      {edu.details}
                    </p>
                  )}
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
