import React from 'react';
import { Globe, ShieldAlert, Target, FileText, Trophy } from 'lucide-react';

export const StatsBar: React.FC = () => {
  const metrics = [
    { 
      value: '10+', 
      label: 'Applications Assessed', 
      sub: 'Client Web & Internal VAPT',
      icon: Globe,
      accent: 'text-indigo-400',
    },
    { 
      value: '20+', 
      label: 'Vulnerabilities Discovered', 
      sub: 'Zero false-positive standard',
      icon: ShieldAlert,
      accent: 'text-sky-400',
    },
    { 
      value: '15+', 
      label: 'Target Scopes Tested', 
      sub: 'HackerOne & Bugcrowd VDPs',
      icon: Target,
      accent: 'text-violet-400',
    },
    { 
      value: '1st', 
      label: 'CTF Champion', 
      sub: 'MGM_SOET (183 points)',
      icon: Trophy,
      accent: 'text-amber-400',
    },
    { 
      value: '10+', 
      label: 'VAPT Reports Authored', 
      sub: 'CVSS scores & PoC documentation',
      icon: FileText,
      accent: 'text-emerald-400',
    },
  ];

  return (
    <section className="py-12 sm:py-16 relative z-10 border-t border-b border-white/[0.06] bg-[#07090e]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Metric Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="bento-card p-4 sm:p-5 flex flex-col justify-between hover:border-indigo-500/30 transition-all group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                    <Icon className={`w-4 h-4 ${item.accent}`} />
                  </div>
                  <span className="text-[10px] font-mono text-zinc-600">0{idx + 1}</span>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight group-hover:text-indigo-200 transition-colors">
                    {item.value}
                  </div>
                  <div className="text-xs font-semibold text-zinc-300 mt-0.5 line-clamp-1 font-display">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-zinc-500 mt-0.5 leading-snug">
                    {item.sub}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
