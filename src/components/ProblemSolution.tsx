"use client";

import React from "react";
import { motion } from "framer-motion";
import { WifiOff, ShieldOff, Smartphone, Shield, Radio, Users } from "lucide-react";

export default function ProblemSolution() {
  const problems = [
    {
      icon: <WifiOff className="w-6 h-6 text-red-400" />,
      title: "Cellular Dead Zones",
      description: "Basements, parking garages, and remote areas lack cellular signals, rendering traditional safety apps completely useless."
    },
    {
      icon: <Smartphone className="w-6 h-6 text-red-400" />,
      title: "Phone Vulnerability",
      description: "Smartphones are the first thing attackers target, steal, or smash, leaving victims with no way to call for help."
    },
    {
      icon: <ShieldOff className="w-6 h-6 text-red-400" />,
      title: "Delayed Trigger Times",
      description: "Unlocking a phone, opening an app, and finding the SOS button takes 15-30 seconds—time you do not have in an emergency."
    }
  ];

  const solutions = [
    {
      icon: <Radio className="w-6 h-6 text-purple-400" />,
      title: "LoRa Radio (100% Offline)",
      description: "Broadcasts alerts on free radio frequencies. Works completely independent of cellular networks, Wi-Fi, or SIM cards."
    },
    {
      icon: <Shield className="w-6 h-6 text-purple-400" />,
      title: "One-Click Hardened Bracelet",
      description: "Worn securely on the wrist. Built with double-tap activation and instant haptic confirmation. Tamper-proof design."
    },
    {
      icon: <Users className="w-6 h-6 text-purple-400" />,
      title: "Community Mesh Networks",
      description: "Alerts nearby SafeBand users and nodes instantly, building a decentralized safety net that scales dynamically."
    }
  ];

  return (
    <section className="relative py-24 px-6 bg-slate-950">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-red-900/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[300px] h-[300px] bg-purple-950/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* SECTION 1: PROBLEM STATEMENT */}
        <div id="problem" className="mb-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full bg-red-950/60 border border-red-900/40 text-red-400 font-bold text-[10px] tracking-wider uppercase">
              The Reality
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-6 tracking-tight">
              Why Traditional Safety Apps Fail
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              When danger strikes, every second counts. Yet, standard solutions rely on infrastructures that fail when you need them most.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {problems.map((problem, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-2xl bg-slate-900/40 border border-red-950/20 hover:border-red-950/40 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-900/5 rounded-full blur-2xl pointer-events-none group-hover:bg-red-900/10 transition-colors" />
                <div className="p-3 rounded-xl bg-red-950/40 border border-red-900/20 w-fit mb-6">
                  {problem.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-red-300 transition-colors">
                  {problem.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {problem.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECTION 2: SOLUTION */}
        <div id="solution" className="border-t border-slate-900 pt-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full bg-purple-950/60 border border-purple-900/40 text-purple-400 font-bold text-[10px] tracking-wider uppercase">
              The SafeBand Solution
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-6 tracking-tight">
              Introducing <span className="text-gradient">SafeBand Safety Bracelet</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              A military-grade offline safety device designed to operate autonomously under any condition, protecting you and alerting others within milliseconds.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {solutions.map((solution, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-8 rounded-2xl bg-slate-900/40 border border-indigo-950/20 hover:border-purple-900/30 transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-900/5 rounded-full blur-2xl pointer-events-none group-hover:bg-purple-900/10 transition-colors" />
                <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-900/20 w-fit mb-6">
                  {solution.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                  {solution.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {solution.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
