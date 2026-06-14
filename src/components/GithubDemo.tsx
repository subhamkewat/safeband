"use client";

import React, { useState } from "react";
import { GitFork, Star, Copy, Check, Terminal, ExternalLink } from "lucide-react";

export default function GithubDemo() {
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const repos = [
    {
      name: "SafeBand-MVP",
      description: "Complete MVP implementation of SafeBand including website source code, future firmware architecture, LoRa communication workflow simulations, and deployment instructions.",
      stars: 0,
      forks: 0,
      lang: "TypeScript"
    }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCmd(id);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <section id="demo-video" className="relative py-24 px-6 bg-slate-900/30 border-y border-slate-900/50">
      
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-900/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* Left: Demo Video Placeholder */}
        <div className="lg:col-span-6 flex flex-col">
          <span className="px-3 py-1 rounded-full bg-purple-950/60 border border-purple-800/40 text-purple-400 font-bold text-[10px] tracking-wider uppercase w-fit mb-4">
            Walkthrough Demo
          </span>
          
          <h2 className="text-3xl font-extrabold text-white mb-6 tracking-tight">
            See SafeBand in Action
          </h2>
          
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            Watch our prototype walkthrough detailing how the hardware triggers, how the signal propagates offline through LoRa, and how coordinates are mapped in the dispatcher command center.
          </p>

          {/* Professional Video Placeholder Panel */}
          <div className="relative aspect-video rounded-2xl overflow-hidden glass-panel border border-slate-800 shadow-2xl flex flex-col justify-between p-6 sm:p-8 bg-slate-950/80">
            {/* Header row with badge */}
            <div className="flex justify-between items-center w-full">
              <span className="text-xs text-slate-400 font-extrabold tracking-widest uppercase">
                SafeBand MVP Demonstration
              </span>
              <span className="px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/30 text-purple-300 font-extrabold text-[10px] tracking-wide uppercase animate-pulse">
                Demo Coming Soon
              </span>
            </div>

            {/* Center bullet points */}
            <div className="flex flex-col gap-2 my-4 text-left">
              <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider mb-1">
                The demonstration will showcase:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-300 font-semibold leading-relaxed pl-1">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  SOS activation process
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  LoRa emergency signal transmission
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  GPS coordinate sharing
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  Community alert workflow
                </li>
                <li className="flex items-center gap-2 sm:col-span-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  Emergency response sequence
                </li>
              </ul>
            </div>

            {/* Footer row message */}
            <div className="pt-4 border-t border-slate-900/80">
              <p className="text-[10px] text-slate-500 italic font-semibold leading-normal">
                &ldquo;A complete walkthrough video will be presented during the evaluation round.&rdquo;
              </p>
            </div>
          </div>
        </div>

        {/* Right: GitHub repositories */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <span className="px-3 py-1 rounded-full bg-indigo-950/60 border border-indigo-900/40 text-indigo-400 font-bold text-[10px] tracking-wider uppercase w-fit mb-4">
            Developer Resources
          </span>
          
          <h2 className="text-3xl font-extrabold text-white mb-6 tracking-tight">
            Open-Source Codebase
          </h2>
          
          <p className="text-slate-400 text-sm leading-relaxed mb-8">
            We believe safety tools should be open, auditable, and accessible. Explore our source repository, download the ESP32 code, or compile the server scripts locally.
          </p>

          <div className="flex flex-col gap-6">
            {repos.map((repo, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-slate-950 border border-slate-900 hover:border-slate-800 transition-colors relative overflow-hidden group"
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-purple-400 fill-current" viewBox="0 0 24 24" fill="currentColor">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                    </svg>
                    <span className="text-sm font-extrabold text-white font-mono hover:text-purple-300 transition-colors cursor-pointer">
                      safeband-community/{repo.name}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3 text-slate-500 font-semibold text-xs font-mono">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-slate-500" /> {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3.5 h-3.5" /> {repo.forks}
                    </span>
                  </div>
                </div>

                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  {repo.description}
                </p>

                {/* Lang tag */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">{repo.lang}</span>
                  </div>

                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider hover:text-indigo-300 flex items-center gap-1"
                  >
                    View Code <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
              </div>
            ))}

            {/* Quick git clone snippet */}
            <div className="flex flex-col gap-2">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Terminal className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-[11px] font-mono text-slate-300 overflow-x-auto whitespace-nowrap">
                    git clone https://github.com/YOUR_USERNAME/SafeBand-MVP.git
                  </span>
                </div>
                
                <button
                  onClick={() => handleCopy("git clone https://github.com/YOUR_USERNAME/SafeBand-MVP.git", "clone")}
                  className="p-2 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white transition-colors shrink-0"
                >
                  {copiedCmd === "clone" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <span className="text-[10px] text-slate-500 italic px-2">
                &ldquo;The repository will continue evolving as the hardware prototype progresses.&rdquo;
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
