import React from 'react';
import { Globe, ShieldAlert, Target, FileText, Trophy } from 'lucide-react';

export const StatsBar: React.FC = () => {
  const metrics = [
    { 
      value: '10+', 
      label: 'APPLICATIONS ASSESSED', 
      sub: 'Client Web & Internal VAPT',
      icon: Globe,
      accent: 'text-[#00ff9d]',
      border: 'hover:border-[#00ff9d]/40',
      glow: 'group-hover:text-[#00ff9d]'
    },
    { 
      value: '20+', 
      label: 'VULNERABILITIES VERIFIED', 
      sub: 'Zero false-positive standard',
      icon: ShieldAlert,
      accent: 'text-cyan-400',
      border: 'hover:border-cyan-400/40',
      glow: 'group-hover:text-cyan-400'
    },
    { 
      value: '15+', 
      label: 'TARGET SCOPES TESTED', 
      sub: 'H1 & Bugcrowd VDPs',
      icon: Target,
      accent: 'text-amber-400',
      border: 'hover:border-amber-400/40',
      glow: 'group-hover:text-amber-400'
    },
    { 
      value: '1st', 
      label: 'CTF CHAMPION', 
      sub: 'MGM_SOET (183 points)',
      icon: Trophy,
      accent: 'text-yellow-400',
      border: 'hover:border-yellow-400/40',
      glow: 'group-hover:text-yellow-400'
    },
    { 
      value: '10+', 
      label: 'REPORTS AUTHORED', 
      sub: 'CVSS scores & reproducible PoCs',
      icon: FileText,
      accent: 'text-emerald-400',
      border: 'hover:border-emerald-400/40',
      glow: 'group-hover:text-emerald-400'
    },
  ];

  return (
    <section className="py-14 sm:py-18 relative z-10 border-t border-b border-cyan-500/15 bg-[#060910]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Top Telemetry Header */}
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-white/5 text-[10px] font-mono text-slate-500 uppercase tracking-[0.25em]">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d] animate-pulse"></span>
            <span>VERIFIED OFFENSIVE SECURITY TELEMETRY</span>
          </span>
          <span className="hidden sm:inline text-cyan-400">DATA INTEGRITY: 100% AUDITED</span>
        </div>

        {/* Cyber Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className={`p-4 sm:p-5 rounded-xl bg-[#090d16]/80 border border-white/10 ${item.border} transition-all duration-300 group hud-bracket-tl`}
              >
                <div className="flex items-center justify-between mb-3">
                  <Icon className={`w-4 h-4 ${item.accent} opacity-80 group-hover:opacity-100 transition-opacity`} />
                  <span className="text-[9px] font-mono text-slate-500 tracking-widest">0{idx + 1}</span>
                </div>
                <div className={`text-3xl sm:text-4xl font-mono font-light text-white tracking-tight ${item.glow} transition-colors duration-300 mb-1`}>
                  {item.value}
                </div>
                <div className="text-[10px] sm:text-[11px] font-mono tracking-[0.15em] text-slate-300 uppercase font-semibold line-clamp-1">
                  {item.label}
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                  {item.sub}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
