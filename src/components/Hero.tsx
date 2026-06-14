"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Play, ArrowRight, Radio } from "lucide-react";

export default function Hero() {
  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 overflow-hidden grid-bg"
    >
      {/* Background gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-indigo-900/10 rounded-full blur-[100px] pointer-events-none" />
      
      {/* Floating particles or shapes */}
      <div className="absolute top-1/3 left-10 w-2 h-2 bg-purple-500 rounded-full opacity-30 animate-pulse-glow" />
      <div className="absolute bottom-1/3 right-10 w-3 h-3 bg-indigo-500 rounded-full opacity-40 animate-pulse-glow" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left: Content */}
        <div className="lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
          <div className="flex flex-wrap gap-3 mb-6 justify-center lg:justify-start">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-950/50 border border-purple-800/40 text-purple-300 font-semibold text-xs tracking-wider uppercase"
            >
              <Radio className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              Next-Gen Personal Safety Wearable
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-950/50 border border-indigo-800/40 text-indigo-300 font-bold text-xs tracking-wider uppercase"
            >
              <span>Hackathon MVP 2026</span>
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-tight text-white mb-6"
          >
            Empowering Safety, <br className="hidden md:block" />
            <span className="text-gradient">Phone-Free, Always-On</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-300 text-base sm:text-lg max-w-xl mb-8 leading-relaxed"
          >
            SafeBand is a smart SOS safety bracelet that works without internet or smartphone connection. Utilizing local LoRa peer mesh network communication and high-precision GPS to protect women and children, instantly alert nearby users, and coordinate emergency response.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <button
              onClick={() => handleScrollTo("contact-form")}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 font-bold text-sm tracking-wider uppercase text-white shadow-xl shadow-purple-950/40 flex items-center justify-center gap-2 group hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
            >
              Explore Prototype
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => handleScrollTo("demo-video")}
              className="px-8 py-4 rounded-full bg-slate-900/80 hover:bg-slate-900 border border-slate-800 font-bold text-sm tracking-wider uppercase text-slate-200 hover:text-white flex items-center justify-center gap-2 hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
            >
              <Play className="w-4 h-4 fill-slate-200 text-transparent" />
              Watch Demo
            </button>
          </motion.div>

          {/* Core highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-3 gap-6 sm:gap-8 mt-12 border-t border-slate-900 pt-8 w-full max-w-lg"
          >
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-white">100%</div>
              <div className="text-xs text-slate-400 mt-1 font-semibold">Offline (No Phone Required)</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-white">Up to 10km</div>
              <div className="text-xs text-slate-400 mt-1 font-semibold">LoRa Broadcast Range</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-extrabold text-white">14 Days</div>
              <div className="text-xs text-slate-400 mt-1 font-semibold">Standby Battery Life</div>
            </div>
          </motion.div>
        </div>

        {/* Right: Bracelet Mockup */}
        <div className="lg:col-span-5 flex justify-center items-center relative min-h-[400px]">
          
          {/* Animated radar rings behind bracelet */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="absolute w-[280px] h-[280px] rounded-full border border-purple-500/20 animate-wave-ring" />
            <div className="absolute w-[360px] h-[360px] rounded-full border border-indigo-500/15 animate-wave-ring [animation-delay:0.7s]" />
            <div className="absolute w-[440px] h-[440px] rounded-full border border-pink-500/10 animate-wave-ring [animation-delay:1.4s]" />
          </div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 70, delay: 0.3 }}
            className="relative z-10 cursor-pointer group"
          >
            {/* The SVG Bracelet design */}
            <svg
              className="w-[320px] h-[320px] filter drop-shadow-[0_0_35px_rgba(168,85,247,0.35)] group-hover:scale-105 transition-transform duration-500"
              viewBox="0 0 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Strap Back */}
              <path
                d="M100 200 C100 130, 300 130, 300 200 C300 270, 100 270, 100 200"
                stroke="url(#strapGrad)"
                strokeWidth="24"
                strokeLinecap="round"
                opacity="0.85"
              />

              {/* Strap Front Highlight Details */}
              <path
                d="M110 200 C110 145, 290 145, 290 200 C290 255, 110 255, 110 200"
                stroke="#4338ca"
                strokeWidth="2"
                opacity="0.4"
              />

              {/* Core Dial Ring Outer */}
              <circle cx="200" cy="200" r="48" fill="url(#dialOuterGrad)" stroke="#6366f1" strokeWidth="2" />
              <circle cx="200" cy="200" r="48" fill="none" stroke="#a855f7" strokeWidth="1" strokeDasharray="6 3" />

              {/* Core Dial Inner */}
              <circle cx="200" cy="200" r="38" fill="url(#dialInnerGrad)" />

              {/* SOS Button Center */}
              <circle
                cx="200"
                cy="200"
                r="26"
                fill="url(#sosGrad)"
                className="group-hover:fill-[url(#sosHoverGrad)] transition-all duration-300 cursor-pointer"
              />

              {/* SOS Logo Text */}
              <text
                x="200"
                y="206"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="16"
                fontWeight="900"
                letterSpacing="1px"
                className="select-none pointer-events-none font-sans"
              >
                SOS
              </text>

              {/* Micro sensor LED */}
              <circle cx="200" cy="164" r="3" fill="#22c55e" className="animate-ping" />
              <circle cx="200" cy="164" r="2" fill="#22c55e" />

              {/* Gradients Definitions */}
              <defs>
                <linearGradient id="strapGrad" x1="100" y1="130" x2="300" y2="270" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#1e1b4b" />
                  <stop offset="25%" stopColor="#312e81" />
                  <stop offset="50%" stopColor="#4f46e5" />
                  <stop offset="75%" stopColor="#312e81" />
                  <stop offset="100%" stopColor="#1e1b4b" />
                </linearGradient>
                
                <linearGradient id="dialOuterGrad" x1="152" y1="152" x2="248" y2="248" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#0f172a" />
                  <stop offset="100%" stopColor="#1e1b4b" />
                </linearGradient>

                <linearGradient id="dialInnerGrad" x1="162" y1="162" x2="238" y2="238" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#312e81" />
                  <stop offset="100%" stopColor="#030712" />
                </linearGradient>

                <linearGradient id="sosGrad" x1="174" y1="174" x2="226" y2="226" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ef4444" />
                  <stop offset="100%" stopColor="#991b1b" />
                </linearGradient>

                <linearGradient id="sosHoverGrad" x1="174" y1="174" x2="226" y2="226" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#f87171" />
                  <stop offset="100%" stopColor="#b91c1c" />
                </linearGradient>
              </defs>
            </svg>

            {/* Glowing Tag under the bracelet */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 py-1.5 px-4 bg-slate-950/90 border border-slate-800 rounded-full flex items-center gap-1.5 shadow-lg">
              <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
              <span className="text-[10px] text-slate-300 font-bold uppercase tracking-wider whitespace-nowrap">
                Click Center to Simulate SOS
              </span>
            </div>
          </motion.div>

          {/* Decorative design cards */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="absolute top-10 right-0 py-2.5 px-4 rounded-xl glass-panel shadow-2xl flex items-center gap-3 border-l-4 border-l-purple-500"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
            <div>
              <div className="text-[10px] text-slate-400 font-semibold uppercase">GPS Link</div>
              <div className="text-xs text-white font-bold">Active & Locked</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="absolute bottom-12 left-0 py-2.5 px-4 rounded-xl glass-panel shadow-2xl flex items-center gap-3 border-l-4 border-l-indigo-500"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-purple-500 animate-pulse" />
            <div>
              <div className="text-[10px] text-slate-400 font-semibold uppercase">LoRa Mesh</div>
              <div className="text-xs text-white font-bold">12 Nearby Nodes</div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
