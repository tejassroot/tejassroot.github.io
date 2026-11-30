import React, { useState } from 'react';
import { skillCategories } from '../data/portfolioData';
import { Search } from 'lucide-react';

export const Skills: React.FC = () => {
  const [activeCategoryId, setActiveCategoryId] = useState<string>('web-api');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'web-api', label: 'Web & API Security' },
    { id: 'network', label: 'Network & Infrastructure' },
    { id: 'recon', label: 'Reconnaissance' },
    { id: 'tools', label: 'Offensive Tooling' },
    { id: 'programming', label: 'Scripting & Automation' },
  ];

  const activeCategory = skillCategories.find((c) => c.id === activeCategoryId) || skillCategories[0];

  const filteredSkills = searchQuery.trim()
    ? skillCategories.flatMap(c => c.skills.map(s => ({ ...s, categoryName: c.title })))
        .filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase().trim()))
    : activeCategory.skills.map(s => ({ ...s, categoryName: activeCategory.title }));

  return (
    <section id="skills" className="py-20 sm:py-28 relative z-10 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono font-medium">
              <span>05</span>
              <span>•</span>
              <span>Capabilities Matrix</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Technical proficiencies & offensive tooling.
            </h2>
          </div>

          {/* Quick Filter Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools & vectors..."
              className="pl-8 pr-3 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] text-xs font-sans text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 transition-colors w-full sm:w-64"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {categories.map((cat) => {
            const isSelected = activeCategoryId === cat.id && !searchQuery;

            return (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategoryId(cat.id);
                  setSearchQuery('');
                }}
                className={`px-4 py-2 rounded-full text-xs font-medium transition cursor-pointer ${
                  isSelected
                    ? 'bg-white text-black font-semibold shadow-sm'
                    : 'bg-white/[0.03] text-zinc-400 hover:text-white hover:bg-white/[0.06] border border-white/[0.06]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Bento Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill, idx) => {
            const pct = skill.level === 'Advanced' ? 95 : skill.level === 'Proficient' ? 88 : 80;

            return (
              <div
                key={idx}
                className="bento-card p-5 space-y-3 hover:border-indigo-500/30 transition-all flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-500 uppercase">
                    {skill.categoryName || 'Offensive Skill'}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                    {skill.level || 'Core'}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-white font-display">
                    {skill.name}
                  </h3>
                  
                  {/* Proficiency Bar */}
                  <div className="mt-3 space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-mono text-zinc-400">
                      <span>Proficiency</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-400"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Subtext info */}
                <div className="pt-2 border-t border-white/[0.04] flex items-center justify-between text-[11px] font-mono text-zinc-500">
                  <span>{skill.highlight ? '★ Primary Specialization' : 'Verified Capability'}</span>
                  <span className="text-indigo-400">OWASP Aligned</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
