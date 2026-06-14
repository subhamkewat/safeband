"use client";

import React, { useState } from "react";
import { AlertCircle, X } from "lucide-react";

export default function MVPDisclaimer() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-[340px] z-50 animate-fade-in-up">
      <div className="glass-panel border-l-4 border-l-amber-500 rounded-xl p-4 shadow-2xl relative flex gap-3 items-start bg-slate-950/98 backdrop-blur-xl">
        <div className="p-1.5 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0 mt-0.5">
          <AlertCircle className="w-3.5 h-3.5" />
        </div>
        
        <div className="flex flex-col pr-5">
          <span className="text-[9px] text-amber-400 font-extrabold uppercase tracking-widest mb-1 leading-none">
            Prototype Status
          </span>
          <p className="text-[10px] text-slate-300 leading-normal font-semibold">
            SafeBand is currently an MVP developed for hackathon evaluation purposes. The software platform is functional, while hardware integration involving ESP32, LoRa communication, and GPS modules is under active development.
          </p>
        </div>

        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-3 right-3 p-0.5 rounded-lg text-slate-500 hover:text-slate-200 transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
