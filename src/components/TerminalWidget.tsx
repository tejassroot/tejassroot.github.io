import React, { useState } from 'react';
import { Terminal, Copy, Check, CornerDownLeft } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const TerminalWidget: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [history, setHistory] = useState<Array<{ cmd: string; out: string | string[] }>>([]);

  const defaultOutputs: Record<string, string | string[]> = {
    whoami: 'tejas-thorat (Penetration Tester | Web, API, Network and Cloud Security)',
    focus: 'Web Application Security | API Security | Network Audits | Cloud Security',
    methodology: 'Manual Testing | Attack Surface Mapping | Business Logic | CVSS',
    status: '● Available for Security Engagements (VAPT / Red Team / Security Consulting)',
    tools: [
      '• Offensive: Burp Suite Pro, Metasploit, Nmap, ffuf, gobuster, sqlmap',
      '• Analysis: Wireshark, Nessus, OpenVAS, Kali Linux',
      '• Recon: Subfinder, Httpx, JSFinder, ReconAutomator',
      '• Scripting: Python, Bash, Asyncio, Linux CLI',
    ],
    certs: [
      '[COMPLETED] Certified Red Team Analyst (CRTA) (CyberWarFare Labs, Dec 2026)',
      '[COMPLETED] Multi-Cloud Red Team Analyst (MCRTA) (CyberWarFare Labs)',
      '[COMPLETED] Certified Cyber Security Analyst (C3SA) (Oct 2026)',
      '[COMPLETED] IBM Cybersecurity Fundamentals (June 2026)',
      '[COMPLETED] Cisco Ethical Hacker (May 2026)',
    ],
    awards: [
      '• 1st Place (183 pts) — MGM_SOET Capture The Flag (2026)',
      '• Microsoft MSRC Special Mentions 2026 (July 2026)',
      '• Intern of the Month (June 2026) — Rudra Tech Services',
      '• Hall of Fame: Microsoft, Bosch, Adore Me, Victoria\'s Secret, TU Delft, Dick\'s, Genius',
    ],
    contact: `Email: ${personalInfo.email} | Phone: ${personalInfo.phone} | Loc: ${personalInfo.location}`,
    help: 'Available commands: whoami, focus, methodology, status, tools, certs, awards, contact, clear',
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCmd = customInput.trim().toLowerCase();
    if (!cleanCmd) return;

    if (cleanCmd === 'clear') {
      setHistory([]);
      setCustomInput('');
      return;
    }

    const output = defaultOutputs[cleanCmd] || `zsh: command not found: ${cleanCmd}. Type "help" for available commands.`;
    setHistory(prev => [...prev, { cmd: customInput.trim(), out: output }]);
    setCustomInput('');
  };

  const runQuickChip = (cmd: string) => {
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }
    const output = defaultOutputs[cmd] || `Output for ${cmd}`;
    setHistory(prev => [...prev, { cmd, out: output }]);
  };

  const handleCopyProfile = () => {
    const textToCopy = `> whoami\n${personalInfo.terminalDefaults.whoami}\n\n> focus\n${personalInfo.terminalDefaults.focus}\n\n> methodology\n${personalInfo.terminalDefaults.methodology}\n\n> status\n${personalInfo.terminalDefaults.status}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-2xl overflow-hidden bg-[#0a0d14] border border-white/[0.08] shadow-2xl font-mono text-xs sm:text-sm text-zinc-200">
      {/* Terminal Title Bar */}
      <div className="bg-white/[0.03] px-4 py-2.5 border-b border-white/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono ml-2">
            <Terminal className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-zinc-200 font-medium">tejas@sec-box</span>
            <span className="text-zinc-600">:</span>
            <span className="text-indigo-400">~/vapt</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyProfile}
            className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white text-[11px] border border-white/[0.06] transition-colors cursor-pointer"
            title="Copy Status Block"
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 text-zinc-400" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Terminal Quick Command Chips */}
      <div className="bg-black/30 px-4 py-2 border-b border-white/[0.04] flex items-center gap-1.5 overflow-x-auto text-[11px] no-scrollbar">
        <span className="text-zinc-500 font-semibold shrink-0">Run:</span>
        {['whoami', 'focus', 'status', 'tools', 'certs', 'awards', 'contact', 'clear'].map(cmd => (
          <button
            key={cmd}
            onClick={() => runQuickChip(cmd)}
            className="px-2 py-0.5 rounded bg-white/[0.03] hover:bg-white/[0.08] text-zinc-400 hover:text-indigo-300 border border-white/[0.05] transition-colors shrink-0 cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>

      {/* Terminal Content Body */}
      <div className="p-4 sm:p-5 space-y-4 max-h-[360px] overflow-y-auto leading-relaxed text-zinc-300">
        
        {/* Default whoami */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-400 text-xs">
            <span>$</span>
            <span>whoami</span>
          </div>
          <p className="text-zinc-200 text-xs font-sans pl-3 border-l border-indigo-500/30">
            {personalInfo.terminalDefaults.whoami}
          </p>
        </div>

        {/* Default focus */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-400 text-xs">
            <span>$</span>
            <span>focus</span>
          </div>
          <p className="text-zinc-300 text-xs pl-3 border-l border-indigo-500/30">
            {personalInfo.terminalDefaults.focus}
          </p>
        </div>

        {/* Default status */}
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-400 text-xs">
            <span>$</span>
            <span>status</span>
          </div>
          <p className="text-emerald-400 text-xs pl-3 border-l border-emerald-500/30">
            {personalInfo.terminalDefaults.status}
          </p>
        </div>

        {/* Dynamic History Output */}
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1 pt-1 animate-in fade-in duration-150">
            <div className="flex items-center gap-2 text-indigo-400 text-xs">
              <span>$</span>
              <span>{item.cmd}</span>
            </div>
            {Array.isArray(item.out) ? (
              <div className="text-zinc-300 text-xs pl-3 border-l border-indigo-500/30 space-y-0.5">
                {item.out.map((line, lIdx) => (
                  <div key={lIdx}>{line}</div>
                ))}
              </div>
            ) : (
              <p className="text-zinc-300 text-xs pl-3 border-l border-indigo-500/30">
                {item.out}
              </p>
            )}
          </div>
        ))}

        {/* Interactive Command Input Form */}
        <form onSubmit={handleCommand} className="flex items-center gap-2 pt-2 border-t border-white/[0.04]">
          <span className="text-indigo-400 text-xs">$</span>
          <input
            type="text"
            value={customInput}
            onChange={(e) => setCustomInput(e.target.value)}
            placeholder="Type 'help', 'tools', 'awards', or 'clear'..."
            className="flex-1 bg-transparent text-xs text-white placeholder-zinc-600 focus:outline-none"
          />
          <button type="submit" className="text-zinc-500 hover:text-white transition-colors cursor-pointer">
            <CornerDownLeft className="w-3.5 h-3.5" />
          </button>
        </form>

      </div>
    </div>
  );
};
