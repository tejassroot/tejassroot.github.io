import React, { useState } from 'react';
import { ArrowUpRight, Terminal, Layers, CheckCircle2 } from 'lucide-react';
import { projectsData } from '../data/portfolioData';

export const Projects: React.FC = () => {
  const [activeProjectTab, setActiveProjectTab] = useState<Record<string, 'arch' | 'terminal'>>({
    reconautomator: 'arch',
    jsfinder: 'arch',
  });

  const toggleTab = (id: string, tab: 'arch' | 'terminal') => {
    setActiveProjectTab(prev => ({ ...prev, [id]: tab }));
  };

  return (
    <section id="projects" className="py-20 sm:py-28 relative z-10 border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 sm:mb-16 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-mono font-medium">
              <span>03</span>
              <span>•</span>
              <span>Offensive Engineering</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Custom security tooling & automation.
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md font-sans">
            Production-grade reconnaissance automation frameworks and high-concurrency JavaScript intelligence engines.
          </p>
        </div>

        {/* Bento Project Cards */}
        <div className="space-y-8 sm:space-y-10">
          {projectsData.map((project, idx) => {
            const currentTab = activeProjectTab[project.id] || 'arch';

            return (
              <div
                key={project.id}
                className="bento-card p-6 sm:p-8 hover:border-indigo-500/30 transition-all group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column (Cols 1-6): Overview, Metrics & Action */}
                  <div className="lg:col-span-6 space-y-6">
                    
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                      <span className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-zinc-300 text-[11px]">
                        0{idx + 1} • {project.tagline}
                      </span>
                      <span className="text-emerald-400 text-xs flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                        Active Tool
                      </span>
                    </div>

                    {/* Project Title with link */}
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-2xl sm:text-3xl font-display font-bold text-white group-hover:text-indigo-200 transition-colors">
                        {project.name}
                      </h3>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 border border-white/[0.1] text-xs font-mono transition group/link"
                      >
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover/link:text-white group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all" />
                      </a>
                    </div>

                    <p className="text-sm text-zinc-300 leading-relaxed font-sans font-light">
                      {project.description}
                    </p>

                    {/* Key Metrics Callouts */}
                    <div className="grid grid-cols-3 gap-3 py-4 border-y border-white/[0.06]">
                      {project.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="space-y-0.5">
                          <div className="text-xl sm:text-2xl font-display font-bold text-white group-hover:text-indigo-300 transition-colors">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-zinc-400 font-sans">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Highlights List */}
                    <div className="space-y-2">
                      <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                        Key Capabilities
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-zinc-300 font-sans">
                        {project.highlights.map((h, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.stack.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-0.5 rounded-md bg-white/[0.04] border border-white/[0.06] text-xs font-mono text-zinc-400"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* Right Column (Cols 7-12): Interactive Visual Tabs */}
                  <div className="lg:col-span-6 space-y-3">
                    
                    {/* View Switcher */}
                    <div className="flex items-center justify-between p-1 rounded-xl bg-white/[0.03] border border-white/[0.06] text-xs font-mono">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => toggleTab(project.id, 'arch')}
                          className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition ${
                            currentTab === 'arch'
                              ? 'bg-white/10 text-white font-medium shadow-sm'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <Layers className="w-3.5 h-3.5 text-indigo-400" />
                          <span>Key Capabilities</span>
                        </button>

                        <button
                          onClick={() => toggleTab(project.id, 'terminal')}
                          className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition ${
                            currentTab === 'terminal'
                              ? 'bg-white/10 text-white font-medium shadow-sm'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <Terminal className="w-3.5 h-3.5 text-sky-400" />
                          <span>CLI Execution</span>
                        </button>
                      </div>

                      <span className="text-[10px] text-zinc-500 hidden sm:inline pr-2">
                        Interactive View
                      </span>
                    </div>

                    {/* Tab 1: Architecture Pipeline */}
                    {currentTab === 'arch' && (
                      <div className="p-5 rounded-xl bg-black/40 border border-white/[0.06] space-y-3 font-mono text-xs">
                        <div className="text-zinc-400 text-[11px] pb-2 border-b border-white/[0.06] flex items-center justify-between">
                          <span>CORE ARCHITECTURE & DESIGN:</span>
                          <span className="text-indigo-400">ENGINE MATRIX</span>
                        </div>

                        <div className="space-y-2.5">
                          {project.highlights.map((highlight, sIdx) => (
                            <div
                              key={sIdx}
                              className="p-2.5 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-start gap-2.5 text-left"
                            >
                              <span className="w-5 h-5 rounded-md bg-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                                0{sIdx + 1}
                              </span>
                              <div className="text-xs text-zinc-300 font-sans leading-relaxed">
                                {highlight}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Tab 2: Terminal Simulation */}
                    {currentTab === 'terminal' && (
                      <div className="p-4 rounded-xl bg-black/70 border border-white/[0.08] font-mono text-xs space-y-3 shadow-inner">
                        <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                          <div className="flex gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></span>
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></span>
                          </div>
                          <span className="text-[10px] text-zinc-500">
                            bash — 80x24
                          </span>
                        </div>

                        {project.cliCommand && (
                          <div className="p-2 rounded bg-white/[0.02] border border-white/[0.04] text-emerald-400 text-xs">
                            $ {project.cliCommand}
                          </div>
                        )}

                        <div className="space-y-1 text-[11px] text-zinc-400 pl-1 leading-relaxed">
                          {project.cliOutput ? (
                            project.cliOutput.map((line, lIdx) => (
                              <p key={lIdx} className={line.startsWith('[✓]') ? 'text-emerald-400' : line.startsWith('[+]') ? 'text-sky-400' : 'text-zinc-400'}>
                                {line}
                              </p>
                            ))
                          ) : (
                            <>
                              <p className="text-zinc-500">[*] Initializing offensive probe modules...</p>
                              <p className="text-indigo-400">[+] Target root resolved: 142.250.190.46</p>
                              <p className="text-emerald-400">[✓] Completed assessment. Zero false positives.</p>
                            </>
                          )}
                        </div>
                      </div>
                    )}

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
