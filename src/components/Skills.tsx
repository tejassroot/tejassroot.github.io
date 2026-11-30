import React, { useState } from 'react';
import { skillCategories } from '../data/portfolioData';
import { Search } from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('web-api');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'web-api', label: 'WEB & API SECURITY' },
    { id: 'network', label: 'NETWORK & CLOUD' },
    { id: 'recon', label: 'RECONNAISSANCE' },
    { id: 'tools', label: 'OFFENSIVE TOOLS' },
    { id: 'programming', label: 'SCRIPTING & SYSTEMS' },
  ];

  const activeCategory = skillCategories.find((c) => c.id === activeCategoryId) || skillCategories[0];

  // If search query is entered, search across ALL categories
  const filteredSkills = searchQuery.trim()
    ? skillCategories.flatMap(c => c.skills.map(s => ({ ...s, categoryName: c.title })))
        .filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase().trim()))
    : activeCategory.skills.map(s => ({ ...s, categoryName: activeCategory.title }));

  return (
    <section id="skills" className="py-24 sm:py-32 relative z-10 border-b border-cyan-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 sm:mb-20">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-4xl sm:text-5xl font-mono font-light text-slate-600">
              05
            </div>
            <div className="text-xs font-mono tracking-[0.25em] text-[#00ff9d] uppercase font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d]"></span>
              TECHNICAL SKILL MATRIX
            </div>
          </div>
          <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <p className="text-sm font-mono text-slate-400 max-w-lg">
              Offensive proficiencies, vulnerability vectors, penetration testing tooling, cloud red teaming, and custom automation.
            </p>

            {/* Quick Filter Search */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter tools & vectors..."
                className="pl-8 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-[#00ff9d] transition-colors w-full sm:w-56"
              />
            </div>
          </div>
        </div>

        {/* Cyber Skill Index Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Navigation (Cols 1-4) */}
          <div className="lg:col-span-4 space-y-2">
            <div className="text-[10px] font-mono tracking-widest text-slate-500 uppercase pb-2">
              SELECT MATRIX DOMAIN:
            </div>
            {categories.map((cat, idx) => {
              const isSelected = activeCategoryId === cat.id && !searchQuery;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategoryId(cat.id);
                    setSearchQuery('');
                  }}
                  className={`w-full text-left px-4 py-3.5 rounded-xl font-mono text-xs tracking-[0.15em] uppercase transition-all flex items-center justify-between cursor-pointer border ${
                    isSelected
                      ? 'bg-[#0d1627] border-[#00ff9d] text-white shadow-[0_0_15px_rgba(0,255,157,0.2)] font-semibold'
                      : 'bg-[#080d16]/80 border-white/5 hover:border-cyan-500/30 text-slate-400 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-[#00ff9d]' : 'bg-slate-700'}`}></span>
                    <span>{cat.label}</span>
                  </span>
                  <span className={`text-[10px] ${isSelected ? 'text-[#00ff9d]' : 'text-slate-600'}`}>
                    0{idx + 1}
                  </span>
                </button>
              );
            })}

            <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 font-mono text-xs text-slate-400 space-y-1.5 mt-4">
              <div className="text-[#00ff9d] font-semibold text-[11px]">STANDARDS COMPLIANCE:</div>
              <div>• OWASP Top 10 & WSTG</div>
              <div>• MITRE ATT&CK Framework</div>
              <div>• CVSS v3.1 / v4.0 Risk Scoring</div>
            </div>
          </div>

          {/* Right Display Area (Cols 5-12) */}
          <div className="lg:col-span-8 bg-[#080d16]/90 border border-cyan-500/20 rounded-2xl p-6 sm:p-10 space-y-6 hud-bracket-tl hud-bracket-br shadow-[0_4px_30px_rgba(0,0,0,0.6)]">
            
            {/* Category Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-white/10 gap-2">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-sans text-white tracking-tight">
                  {searchQuery ? `Search Results for "${searchQuery}"` : activeCategory.title}
                </h3>
                <p className="text-xs text-slate-400 font-sans mt-0.5">
                  {searchQuery ? `Matching competencies across all security domains` : activeCategory.description}
                </p>
              </div>
              <div className="text-xs font-mono text-[#00ff9d] bg-[#00ff9d]/10 px-2.5 py-1 rounded border border-[#00ff9d]/30 shrink-0 self-start sm:self-auto">
                {filteredSkills.length} SKILLS INDEXED
              </div>
            </div>

            {/* Technology Items Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filteredSkills.map((skill, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between group ${
                    skill.highlight
                      ? 'bg-slate-900/90 border-emerald-500/30 hover:border-[#00ff9d] hover:shadow-[0_0_15px_rgba(0,255,157,0.15)]'
                      : 'bg-slate-900/50 border-white/5 hover:border-cyan-500/30'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${skill.highlight ? 'bg-[#00ff9d] shadow-[0_0_6px_#00ff9d]' : 'bg-cyan-500/60'}`}></span>
                    <span className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-white font-sans">
                      {skill.name}
                    </span>
                  </div>

                  <span className={`text-[9px] font-mono px-2 py-0.5 rounded uppercase font-semibold ${
                    skill.highlight
                      ? 'text-[#00ff9d] bg-emerald-950/60 border border-emerald-500/30'
                      : 'text-slate-500 bg-slate-800/60'
                  }`}>
                    {skill.highlight ? 'CORE' : 'PRO'}
                  </span>
                </div>
              ))}
            </div>

            {/* Note on Testing Rigor */}
            <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-500">
              <span>* Validated during commercial VAPT & active bug bounty scopes.</span>
              <span className="text-cyan-400">100% REPRODUCIBLE</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
