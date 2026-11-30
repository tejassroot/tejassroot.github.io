import React, { useState } from 'react';

interface LayerNode {
  id: string;
  name: string;
  count: string;
  subtext: string;
  activeMetrics: string;
  technologies: string[];
}

export const AttackSurfaceVisualizer: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<number>(3);

  const layers: LayerNode[] = [
    {
      id: '01',
      name: 'INTERNET PERIMETER',
      count: '01 ASN / CIDR',
      subtext: 'BGP routing, IP range discovery & external ingress',
      activeMetrics: '0.0.0.0/0 External Ingress',
      technologies: ['ASN Mapping', 'CIDR Discovery', 'Edge Banners'],
    },
    {
      id: '02',
      name: 'ROOT DOMAINS',
      count: '15+ Primary Targets',
      subtext: 'Core enterprise domains, acquisitions & third-party roots',
      activeMetrics: 'DNS Zone & Certificate Transparency',
      technologies: ['crt.sh', 'Amass', 'DNS Records'],
    },
    {
      id: '03',
      name: 'SUBDOMAINS & HOSTS',
      count: '140+ Assets Resolved',
      subtext: 'Multi-stage discovery via Subfinder, Dnsx & active bruteforce',
      activeMetrics: '100% Validated Live Hosts',
      technologies: ['Subfinder', 'Dnsx', 'Naabu'],
    },
    {
      id: '04',
      name: 'WEB APPLICATIONS',
      count: '10+ Production Apps',
      subtext: 'HTTP probing, tech stack fingerprinting & routing structures',
      activeMetrics: 'Httpx Probing & Port Sweeps',
      technologies: ['Httpx', 'Wappalyzer', 'TLS Handshakes'],
    },
    {
      id: '05',
      name: 'APIS & MICROSERVICES',
      count: '200+ Discovered Routes',
      subtext: 'REST, GraphQL, WebSocket endpoints & auth boundaries',
      activeMetrics: 'BOLA & BAC Testing Matrix',
      technologies: ['Burp Suite', 'Postman', 'GraphQL Introspection'],
    },
    {
      id: '06',
      name: 'VULNERABILITY NODES',
      count: '20+ Verified Findings',
      subtext: 'Manual verification, business logic flaws & reproducible PoCs',
      activeMetrics: 'Zero False Positives',
      technologies: ['BAC Validation', 'Auth Drift', 'Business Logic'],
    },
  ];

  return (
    <div className="relative w-full rounded-xl bg-[#080d16]/90 border border-cyan-500/25 p-5 sm:p-6 font-mono select-none overflow-hidden group shadow-[0_0_35px_-5px_rgba(0,0,0,0.9)] hud-bracket-tl hud-bracket-br">
      
      {/* Visualizer Top Bar */}
      <div className="flex items-center justify-between pb-3.5 border-b border-cyan-500/20 text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#00ff9d] animate-pulse shadow-[0_0_8px_#00ff9d]"></span>
          <span className="text-white font-semibold tracking-wider text-[11px]">
            ATTACK-SURFACE RECON RADAR
          </span>
        </div>
        <span className="text-[10px] text-cyan-400 tracking-widest font-mono bg-cyan-950/50 px-2 py-0.5 rounded border border-cyan-500/30">
          VAPT // 2026
        </span>
      </div>

      {/* Interactive Layer Flow */}
      <div className="py-4 space-y-1.5 relative">
        
        {/* Connecting Vertical Hairline with signal animation */}
        <div className="absolute left-[23px] top-6 bottom-6 w-[1px] bg-slate-800" />
        <div 
          className="absolute left-[23px] w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-[#00ff9d] to-[#00f0ff] transition-all duration-300 pointer-events-none shadow-[0_0_10px_#00ff9d]"
          style={{
            top: `${(activeLayer / (layers.length - 1)) * 65}%`,
            height: '35px'
          }}
        />

        {layers.map((layer, idx) => {
          const isSelected = activeLayer === idx;
          return (
            <div
              key={layer.id}
              onClick={() => setActiveLayer(idx)}
              onMouseEnter={() => setActiveLayer(idx)}
              className={`relative flex items-center justify-between p-2.5 rounded-lg border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-slate-900/95 border-emerald-400/50 text-white shadow-[0_0_15px_rgba(0,255,157,0.15)]'
                  : 'bg-transparent border-transparent hover:bg-slate-900/50 text-slate-400 hover:text-slate-200'
              }`}
            >
              {/* Left Node Indicator & Layer Name */}
              <div className="flex items-center gap-3 z-10">
                <div
                  className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-all ${
                    isSelected
                      ? 'border-[#00ff9d] bg-emerald-950 scale-110 shadow-[0_0_10px_rgba(0,255,157,0.8)]'
                      : 'border-slate-700 bg-slate-900'
                  }`}
                >
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d]"></span>}
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-cyan-400 font-mono">[{layer.id}]</span>
                    <span className={`text-xs font-semibold tracking-wide ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                      {layer.name}
                    </span>
                  </div>
                  {isSelected && (
                    <span className="text-[10px] text-slate-400 font-sans mt-0.5 max-w-xs sm:max-w-md line-clamp-1">
                      {layer.subtext}
                    </span>
                  )}
                </div>
              </div>

              {/* Right Count Tag */}
              <div className="text-right z-10">
                <span className={`text-[11px] font-mono px-2 py-0.5 rounded ${isSelected ? 'text-[#00ff9d] bg-emerald-950/60 font-semibold border border-emerald-500/30' : 'text-slate-500'}`}>
                  {layer.count}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Layer Detail Drawer (Active Node Telemetry) */}
      <div className="pt-3.5 border-t border-cyan-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs font-mono">
        <div className="flex items-center gap-2 text-slate-400 text-[11px]">
          <span className="text-cyan-400 font-semibold">PIPELINE:</span>
          <span className="text-[#00ff9d] font-medium">{layers[activeLayer].activeMetrics}</span>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {layers[activeLayer].technologies.map((tech, tIdx) => (
            <span
              key={tIdx}
              className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700/80 text-[10px] text-slate-300 hover:border-cyan-500/50 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
};
