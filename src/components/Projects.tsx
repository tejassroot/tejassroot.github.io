import React, { useState } from 'react';
import { ArrowUpRight, Terminal, Layers } from 'lucide-react';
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
    <section id="projects" className="py-24 sm:py-32 relative z-10 border-b border-cyan-500/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 sm:mb-20">
          <div className="lg:col-span-4 space-y-2">
            <div className="text-4xl sm:text-5xl font-mono font-light text-slate-600">
              03
            </div>
            <div className="text-xs font-mono tracking-[0.25em] text-[#00ff9d] uppercase font-semibold flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d]"></span>
              OFFENSIVE TOOLING & PROJECTS
            </div>
          </div>
          <div className="lg:col-span-8 flex items-end">
            <p className="text-sm font-mono text-slate-400">
              Custom reconnaissance automation frameworks and high-concurrency JavaScript intelligence engines.
            </p>
          </div>
        </div>

        {/* Cyber Project Panels */}
        <div className="space-y-16 sm:space-y-20">
          {projectsData.map((project, idx) => {
            const currentTab = activeProjectTab[project.id] || 'arch';

            return (
              <div
                key={project.id}
                className="p-6 sm:p-10 rounded-2xl bg-[#080d16]/80 border border-white/10 hover:border-cyan-500/40 transition-all duration-300 hud-bracket-tl hud-bracket-br shadow-[0_4px_30px_rgba(0,0,0,0.6)] group"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  
                  {/* Left Column (Cols 1-6): Overview, Metrics & Action */}
                  <div className="lg:col-span-6 space-y-6">
                    
                    <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                      <span className="px-2.5 py-0.5 rounded bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 text-[10px] font-semibold">
                        PROJECT 0{idx + 1} // {project.tagline.toUpperCase()}
                      </span>
                      <span className="text-emerald-400 font-mono text-[11px] hidden sm:inline">
                        GITHUB READY
                      </span>
                    </div>

                    {/* Project Title with link */}
                    <div className="flex items-center justify-between gap-4">
                      <h3 className="text-3xl sm:text-4xl font-sans font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {project.name}
                      </h3>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono tracking-[0.15em] text-[#00ff9d] hover:text-white bg-[#00ff9d]/10 hover:bg-[#00ff9d]/20 px-3 py-1.5 rounded border border-[#00ff9d]/30 transition-all shrink-0 cursor-pointer"
                      >
                        <span>GITHUB</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
                      {project.description}
                    </p>

                    {/* Key Metrics Callouts */}
                    <div className="grid grid-cols-3 gap-3 py-4 border-y border-white/10">
                      {project.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="space-y-0.5">
                          <div className="text-2xl sm:text-3xl font-mono font-light text-white group-hover:text-[#00ff9d] transition-colors">
                            {m.value}
                          </div>
                          <div className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Highlights List */}
                    <div className="space-y-2.5">
                      <div className="text-[11px] font-mono tracking-widest text-slate-400 uppercase font-semibold">
                        CORE CAPABILITIES:
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-300 font-sans">
                        {project.highlights.map((hl, hIdx) => (
                          <li key={hIdx} className="flex items-start gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d] mt-2 shrink-0 shadow-[0_0_6px_#00ff9d]"></span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technology Stack */}
                    <div className="pt-2 flex flex-wrap items-center gap-1.5 text-xs font-mono">
                      <span className="text-slate-500 text-[10px] uppercase tracking-wider mr-1">STACK:</span>
                      {project.stack.map((tech, tIdx) => (
                        <span key={tIdx} className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-slate-300 text-[11px]">
                          {tech}
                        </span>
                      ))}
                    </div>

                  </div>

                  {/* Right Column (Cols 7-12): Visual Terminal & Pipeline Deck */}
                  <div className="lg:col-span-6 bg-[#060910] border border-cyan-500/20 rounded-xl overflow-hidden font-mono text-xs shadow-inner">
                    
                    {/* View Switcher Header */}
                    <div className="px-4 py-2.5 bg-[#090e18] border-b border-cyan-500/20 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => toggleTab(project.id, 'arch')}
                          className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] tracking-wider transition-colors cursor-pointer ${
                            currentTab === 'arch'
                              ? 'bg-emerald-500/20 text-[#00ff9d] font-semibold border border-emerald-500/30'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          <Layers className="w-3 h-3" />
                          <span>ARCHITECTURE</span>
                        </button>

                        {project.cliOutput && (
                          <button
                            onClick={() => toggleTab(project.id, 'terminal')}
                            className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] tracking-wider transition-colors cursor-pointer ${
                              currentTab === 'terminal'
                                ? 'bg-cyan-500/20 text-cyan-300 font-semibold border border-cyan-500/30'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <Terminal className="w-3 h-3 text-cyan-400" />
                            <span>CLI EXECUTION</span>
                          </button>
                        )}
                      </div>

                      <span className="text-[10px] text-slate-500 tracking-wider">
                        TELEMETRY DECK
                      </span>
                    </div>

                    {/* Tab Body */}
                    <div className="p-5 sm:p-6">
                      {currentTab === 'arch' ? (
                        project.id === 'reconautomator' ? (
                          /* ReconAutomator 6-Stage Pipeline */
                          <div className="space-y-4">
                            <div className="text-[10px] text-slate-400 tracking-wider uppercase mb-2">
                              AUTOMATED 6-STAGE RECON PIPELINE:
                            </div>
                            
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-center">
                              {[
                                { step: '01', title: 'SUBDOMAINS', tool: 'Subfinder' },
                                { step: '02', title: 'DNS RESOLUTION', tool: 'Dnsx' },
                                { step: '03', title: 'HTTP PROBING', tool: 'Httpx' },
                                { step: '04', title: 'PORT SWEEPS', tool: 'Naabu' },
                                { step: '05', title: 'ENDPOINT CRAWL', tool: 'Katana' },
                                { step: '06', title: 'SECRETS & AST', tool: 'Regex / AST' },
                              ].map((pipe, pIdx) => (
                                <div
                                  key={pIdx}
                                  className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 space-y-1 hover:border-[#00ff9d]/50 transition-colors"
                                >
                                  <div className="text-[9px] text-slate-500 font-mono">STAGE {pipe.step}</div>
                                  <div className="text-xs font-semibold text-white tracking-wide">{pipe.title}</div>
                                  <div className="text-[10px] text-[#00ff9d] font-mono">{pipe.tool}</div>
                                </div>
                              ))}
                            </div>

                            <div className="pt-3 border-t border-slate-800 space-y-1 text-[11px] text-slate-400">
                              <div className="flex justify-between">
                                <span>Attack Surface Mapping:</span>
                                <span className="text-[#00ff9d] font-medium">60% Faster Discovery</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Endpoint Extraction:</span>
                                <span className="text-white font-medium">200+ REST & GraphQL</span>
                              </div>
                            </div>
                          </div>
                        ) : (
                          /* JSFinder Details */
                          <div className="space-y-4">
                            <div className="text-[10px] text-slate-400 tracking-wider uppercase">
                              ASYNC ASSET MINER TELEMETRY:
                            </div>

                            <div className="space-y-2">
                              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                                <span className="text-slate-300">JavaScript File Ingestion</span>
                                <span className="text-[#00ff9d] font-semibold">500+ Files / Run</span>
                              </div>
                              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                                <span className="text-slate-300">Concurrent Subdomain Sweep</span>
                                <span className="text-white font-semibold">50+ Subdomains</span>
                              </div>
                              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                                <span className="text-slate-300">Unbundled Source Maps</span>
                                <span className="text-cyan-400 font-semibold">.map File Extraction</span>
                              </div>
                              <div className="p-3 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                                <span className="text-slate-300">Scope Guardrails</span>
                                <span className="text-amber-400 font-semibold">Dynamic Rate Limiting</span>
                              </div>
                            </div>

                            <div className="pt-2 text-[11px] text-slate-400">
                              Built for high-concurrency client-side code mining and uncovering hidden API endpoints.
                            </div>
                          </div>
                        )
                      ) : (
                        /* CLI Simulated Terminal View */
                        <div className="space-y-3 font-mono">
                          {project.cliCommand && (
                            <div className="flex items-center gap-2 p-2.5 rounded bg-slate-950 border border-slate-800 text-xs text-cyan-300">
                              <span className="text-emerald-400">$</span>
                              <span className="font-semibold">{project.cliCommand}</span>
                            </div>
                          )}

                          <div className="p-3 rounded bg-slate-950/80 border border-slate-800/80 space-y-1.5 text-[11px] text-slate-300 max-h-[220px] overflow-y-auto">
                            {project.cliOutput?.map((line, lIdx) => (
                              <div 
                                key={lIdx}
                                className={
                                  line.includes('[✓]')
                                    ? 'text-[#00ff9d] font-semibold'
                                    : line.includes('STAGE')
                                    ? 'text-cyan-300 font-semibold'
                                    : 'text-slate-300'
                                }
                              >
                                {line}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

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
