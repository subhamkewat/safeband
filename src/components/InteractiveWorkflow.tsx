"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radio, Users, Heart, Siren, ArrowRight, Smartphone, Compass } from "lucide-react";

interface WorkflowStep {
  id: number;
  label: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  technicalDetails: string;
  illustration: React.ReactNode;
}

export default function InteractiveWorkflow() {
  const [activeStep, setActiveStep] = useState(0);

  const steps: WorkflowStep[] = [
    {
      id: 0,
      label: "Press SOS",
      icon: <Heart className="w-5 h-5" />,
      title: "1. Hardware Trigger",
      subtitle: "Instant Double-Tap Activation",
      description: "A double-press of the recessed sapphire SOS button activates the onboard ESP32. The bracelet vibrates twice, providing silent haptic confirmation to the user that the alert is active.",
      technicalDetails: "Triggers hardware interrupt on ESP32 | Silent vibration motor feedback | Prepares AES-256 encrypted emergency payload containing Device ID and GPS coordinates.",
      illustration: (
        <svg viewBox="0 0 200 200" className="w-full h-full max-h-[220px]">
          <circle cx="100" cy="100" r="60" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="5 5" className="animate-spin [animation-duration:15s]" />
          <circle cx="100" cy="100" r="50" fill="#7f1d1d" opacity="0.3" className="animate-pulse" />
          <circle cx="100" cy="100" r="35" fill="url(#btnGrad)" stroke="#ef4444" strokeWidth="2" />
          <text x="100" y="105" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">SOS</text>
          <defs>
            <linearGradient id="btnGrad" x1="100" y1="65" x2="100" y2="135" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
          </defs>
        </svg>
      )
    },
    {
      id: 1,
      label: "LoRa Signal",
      icon: <Radio className="w-5 h-5" />,
      title: "2. Radio Broadcast",
      subtitle: "Long-Range Offline Signal Transmission",
      description: "The built-in LoRa transceiver broadcasts an emergency packet up to 10 kilometers. Because LoRa uses license-free sub-GHz radio bands, it penetrates walls, tunnels, and dense forests where cellular networks fail.",
      technicalDetails: "RFM95W LoRa Transceiver | 868/915 MHz frequency | +20 dBm high-efficiency power amplifier | Penetrates thick structures.",
      illustration: (
        <svg viewBox="0 0 200 200" className="w-full h-full max-h-[220px]">
          <circle cx="100" cy="100" r="20" fill="#a855f7" className="animate-ping" />
          <circle cx="100" cy="100" r="15" fill="#6366f1" />
          <path d="M 80,100 A 20,20 0 0,1 120,100" stroke="#818cf8" strokeWidth="3" fill="none" strokeLinecap="round" className="animate-pulse" />
          <path d="M 60,100 A 40,40 0 0,1 140,100" stroke="#a78bfa" strokeWidth="3" fill="none" strokeLinecap="round" className="animate-pulse [animation-delay:0.2s]" />
          <path d="M 40,100 A 60,60 0 0,1 160,100" stroke="#f472b6" strokeWidth="2" fill="none" strokeLinecap="round" className="animate-pulse [animation-delay:0.4s]" />
        </svg>
      )
    },
    {
      id: 2,
      label: "Nearby Users",
      icon: <Users className="w-5 h-5" />,
      title: "3. Local Community Mesh",
      subtitle: "Decentralized Crowdsourced Safety Mesh",
      description: "Every SafeBand device and local gateway acts as a node in a decentralized mesh network. The signal is received by nearby users and gateways, who are instantly alerted to assist.",
      technicalDetails: "Ad-hoc mesh routing | Multi-hop forwarding protocols | Alerts nearby smartphones via BLE | Extremely low latency (<250ms).",
      illustration: (
        <svg viewBox="0 0 200 200" className="w-full h-full max-h-[220px]">
          {/* Nodes */}
          <circle cx="100" cy="100" r="8" fill="#a855f7" />
          <circle cx="50" cy="60" r="8" fill="#6366f1" />
          <circle cx="150" cy="60" r="8" fill="#6366f1" />
          <circle cx="70" cy="150" r="8" fill="#6366f1" />
          <circle cx="130" cy="150" r="8" fill="#6366f1" />
          {/* Connecting Lines */}
          <line x1="100" y1="100" x2="50" y2="60" stroke="#818cf8" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" />
          <line x1="100" y1="100" x2="150" y2="60" stroke="#818cf8" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse [animation-delay:0.2s]" />
          <line x1="100" y1="100" x2="70" y2="150" stroke="#818cf8" strokeWidth="2" strokeDasharray="4 4" />
          <line x1="100" y1="100" x2="130" y2="150" stroke="#818cf8" strokeWidth="2" strokeDasharray="4 4" />
          <line x1="50" y1="60" x2="150" y2="60" stroke="#475569" strokeWidth="1" />
          <line x1="70" y1="150" x2="130" y2="150" stroke="#475569" strokeWidth="1" />
        </svg>
      )
    },
    {
      id: 3,
      label: "Family",
      icon: <Smartphone className="w-5 h-5" />,
      title: "4. Guardian Notifications",
      subtitle: "Instant Multi-Channel Alerts with GPS",
      description: "When the LoRa packet reaches any internet-connected SafeBand Gateway (within 10km), the server triggers instant notifications. Guardians receive high-priority SMS, phone calls, and map navigation links.",
      technicalDetails: "Node.js API gateway | Twilio SMS API | WebSockets for live telemetry | Precision GPS coordinates mapped via Google Maps.",
      illustration: (
        <svg viewBox="0 0 200 200" className="w-full h-full max-h-[220px]">
          {/* Phone */}
          <rect x="70" y="30" width="60" height="120" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="3" />
          <line x1="90" y1="140" x2="110" y2="140" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
          <circle cx="100" cy="40" r="3" fill="#475569" />
          {/* Glowing alert on phone */}
          <rect x="76" y="55" width="48" height="65" rx="4" fill="#7f1d1d" stroke="#ef4444" strokeWidth="1" />
          <text x="100" y="75" textAnchor="middle" fill="#f87171" fontSize="8" fontWeight="bold">EMERGENCY</text>
          <text x="100" y="90" textAnchor="middle" fill="white" fontSize="6">Mom: SOS Active</text>
          <Compass cx="100" cy="108" className="w-4 h-4 text-purple-400 mx-auto" />
          <circle cx="100" cy="105" r="5" fill="#a855f7" className="animate-ping" />
        </svg>
      )
    },
    {
      id: 4,
      label: "Response",
      icon: <Siren className="w-5 h-5" />,
      title: "5. Emergency Dispatch",
      subtitle: "Professional Emergency Integration",
      description: "The alert system automatically generates a dispatch ticket at local police command centers and medical response units. Responders receive exact GPS locations, device ID details, and continuous updates.",
      technicalDetails: "JSON Webhook dispatch integration | Active telemetry routing | Rescuer turn-by-turn routing optimization | Continuous heart rate and status checks (optional).",
      illustration: (
        <svg viewBox="0 0 200 200" className="w-full h-full max-h-[220px]">
          {/* Siren lights */}
          <path d="M 60,110 L 140,110 L 120,60 L 80,60 Z" fill="#1e3a8a" stroke="#3b82f6" strokeWidth="2" />
          <circle cx="85" cy="85" r="8" fill="#ef4444" className="animate-pulse" />
          <circle cx="115" cy="85" r="8" fill="#3b82f6" className="animate-pulse [animation-delay:0.3s]" />
          <rect x="70" y="110" width="60" height="20" rx="3" fill="#475569" />
          {/* Light flashes */}
          <path d="M 85,85 L 40,40" stroke="#f87171" strokeWidth="4" strokeLinecap="round" opacity="0.6" className="animate-pulse" />
          <path d="M 115,85 L 160,40" stroke="#60a5fa" strokeWidth="4" strokeLinecap="round" opacity="0.6" className="animate-pulse [animation-delay:0.3s]" />
        </svg>
      )
    }
  ];

  return (
    <section id="workflow" className="relative py-24 px-6 bg-slate-900/30 border-y border-slate-900/50">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-950/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 rounded-full bg-purple-950/60 border border-purple-800/40 text-purple-400 font-bold text-[10px] tracking-wider uppercase">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-6 tracking-tight">
            The SafeBand SOS Chain
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Click on each step below to follow the journey of an SOS alert from the bracelet press to the final emergency team dispatch.
          </p>
        </div>

        {/* Step Tabs Grid */}
        <div className="flex flex-wrap md:flex-nowrap items-center justify-between gap-2 bg-slate-950/80 p-2 rounded-2xl border border-slate-800/80 mb-12 shadow-xl">
          {steps.map((step) => {
            const isActive = activeStep === step.id;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(step.id)}
                className={`flex-1 min-w-[120px] flex items-center justify-center gap-3 py-3.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-950/30 scale-[1.02]"
                    : "text-slate-400 hover:text-white hover:bg-slate-900/50"
                }`}
              >
                <span className={`p-1.5 rounded-lg ${isActive ? "bg-white/10" : "bg-slate-900"}`}>
                  {step.icon}
                </span>
                <span className="hidden sm:inline">{step.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Step Panel */}
        <div className="glass-panel rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-950/10 rounded-full blur-[100px] pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              
              {/* Left: Illustration */}
              <div className="lg:col-span-5 flex justify-center items-center bg-slate-950/40 rounded-2xl border border-slate-900/60 p-6 min-h-[260px] filter drop-shadow-[0_0_20px_rgba(99,102,241,0.08)]">
                {steps[activeStep].illustration}
              </div>

              {/* Right: Content */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <span className="text-purple-400 text-xs font-extrabold uppercase tracking-widest mb-2">
                  {steps[activeStep].subtitle}
                </span>
                
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 tracking-tight">
                  {steps[activeStep].title}
                </h3>
                
                <p className="text-slate-300 text-sm sm:text-base mb-6 leading-relaxed">
                  {steps[activeStep].description}
                </p>

                {/* Technical Specifications Sub-panel */}
                <div className="bg-slate-950/80 rounded-xl p-5 border border-slate-900 flex flex-col gap-1">
                  <span className="text-[10px] text-purple-400 font-extrabold uppercase tracking-widest">
                    Technical Specifications
                  </span>
                  <span className="text-xs text-slate-400 font-mono leading-relaxed">
                    {steps[activeStep].technicalDetails}
                  </span>
                </div>

                {/* Navigation instructions */}
                <div className="flex justify-between items-center mt-6 pt-6 border-t border-slate-900/60">
                  <button
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep(activeStep - 1)}
                    className="text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
                  >
                    Previous Step
                  </button>
                  <span className="text-xs font-mono text-slate-500 font-bold">
                    Step {activeStep + 1} / {steps.length}
                  </span>
                  <button
                    disabled={activeStep === steps.length - 1}
                    onClick={() => setActiveStep(activeStep + 1)}
                    className="text-xs font-bold uppercase tracking-wider text-purple-400 hover:text-purple-300 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-1.5 transition-colors"
                  >
                    Next Step
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
