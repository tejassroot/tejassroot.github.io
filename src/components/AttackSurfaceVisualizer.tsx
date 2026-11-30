import React, { useState } from 'react';
import { ChevronRight, Activity } from 'lucide-react';

interface LayerNode {
  id: string;
  name: string;
  count: string;
  subtext: string;
  activeMetrics: string;
  technologies: string[];
}

export const AttackSurfaceVisualizer: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<number>(4);

  const layers: LayerNode[] = [
    {
      id: '01',
      name: 'Internet Perimeter',
      count: 'ASN & CIDR Range',
      subtext: 'BGP routing, IP range discovery & external ingress',
      activeMetrics: 'Autonomous System Ingress Mapping',
      technologies: ['ASN Mapping', 'CIDR Discovery', 'Edge Banners'],
    },
    {
      id: '02',
      name: 'Root Domains & DNS',
      count: '15+ Core Targets',
      subtext: 'Core enterprise domains, acquisitions & sub-zones',
      activeMetrics: 'DNS Zone & Certificate Transparency',
      technologies: ['crt.sh', 'Amass', 'DNS Records'],
    },
    {
      id: '03',
      name: 'Subdomains & Host Graph',
      count: '140+ Assets Resolved',
      subtext: 'Active brute-force & passive discovery pipeline',
      activeMetrics: '100% Validated Live Hosts',
      technologies: ['Subfinder', 'Dnsx', 'Naabu'],
    },
    {
      id: '04',
      name: 'Web Applications',
      count: '10+ Production Apps',
      subtext: 'HTTP probing, framework fingerprinting & route trees',
      activeMetrics: 'Httpx Probing & Port Sweeps',
      technologies: ['Httpx', 'Wappalyzer', 'TLS Handshakes'],
    },
    {
      id: '05',
      name: 'APIs & Microservices',
      count: '200+ Route Handlers',
      subtext: 'REST, GraphQL, and authenticated endpoints',
      activeMetrics: 'BOLA & Authorization Testing Matrix',
      technologies: ['Burp Suite', 'Postman', 'GraphQL Introspection'],
    },
    {
      id: '06',
      name: 'Vulnerability Findings',
      count: '20+ Verified Flaws',
      subtext: 'Zero false-positive manual business logic verification',
      activeMetrics: 'OWASP Top 10 & Access Control PoCs',
      technologies: ['BAC Validation', 'IDOR', 'Business Logic'],
    },
  ];

  return (
    <div className="w-full space-y-3 font-sans select-none">
      
      {/* Interactive Layer Flow */}
      <div className="space-y-1.5 relative">
        {layers.map((layer, idx) => {
          const isSelected = activeLayer === idx;
          return (
            <div
              key={layer.id}
              onClick={() => setActiveLayer(idx)}
              className={`p-2.5 rounded-xl transition-all cursor-pointer border text-left ${
                isSelected
                  ? 'bg-indigo-500/10 border-indigo-500/40 shadow-sm'
                  : 'bg-white/[0.02] border-white/[0.04] hover:bg-white/[0.05] hover:border-white/[0.08]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <span className={`font-mono text-[10px] px-1.5 py-0.5 rounded ${
                    isSelected ? 'bg-indigo-500 text-white font-semibold' : 'bg-white/[0.06] text-zinc-400'
                  }`}>
                    {layer.id}
                  </span>
                  <span className={`text-xs font-medium tracking-tight ${
                    isSelected ? 'text-white font-semibold' : 'text-zinc-300'
                  }`}>
                    {layer.name}
                  </span>
                </div>

                <div className="flex items-center gap-2 font-mono text-[10px]">
                  <span className={isSelected ? 'text-indigo-300 font-medium' : 'text-zinc-500'}>
                    {layer.count}
                  </span>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform ${
                    isSelected ? 'rotate-90 text-indigo-400' : 'text-zinc-600'
                  }`} />
                </div>
              </div>

              {/* Collapsible Detail Panel */}
              {isSelected && (
                <div className="mt-2.5 pt-2.5 border-t border-indigo-500/20 text-xs space-y-2 animate-in fade-in duration-200">
                  <p className="text-[11px] text-zinc-300 leading-relaxed font-normal">
                    {layer.subtext}
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {layer.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded-md bg-white/[0.06] border border-white/[0.08] text-[10px] font-mono text-zinc-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 pt-1">
                    <Activity className="w-3 h-3" />
                    <span>Audit Status: {layer.activeMetrics}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

    </div>
  );
};
