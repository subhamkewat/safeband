"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Sparkles, MapPin, Zap } from "lucide-react";

export default function ImpactRoadmap() {
  const impacts = [
    {
      icon: <Zap className="w-6 h-6 text-purple-400" />,
      stat: "78%",
      label: "Faster Response",
      description: "Direct offline LoRa broadcasting bypasses cloud latency, routing alerts to local helpers and response teams within seconds."
    },
    {
      icon: <MapPin className="w-6 h-6 text-purple-400" />,
      stat: "100%",
      label: "Area Coverage",
      description: "Decentralized mesh networks eliminate reliance on cellular carriers. SafeBand functions in cell-dead basements, forests, and subways."
    },
    {
      icon: <Award className="w-6 h-6 text-purple-400" />,
      stat: "Verified",
      label: "Prototype Validation",
      description: "Validated through extensive problem analysis and user-centric design to address real-world safety challenges."
    }
  ];

  const milestones = [
    {
      quarter: "Q3 2026",
      title: "Pilot Testing & Mesh Expansion",
      description: "Launch beta pilot program in 5 university campuses. Deploy 150 localized mesh router beacons on streetlights to extend standard range.",
      status: "planned"
    },
    {
      quarter: "Q4 2026",
      title: "AI Threat Analysis Integration",
      description: "Introduce smart anomalies detection inside the companion mobile app, scanning public reports and predicting safer travel paths.",
      status: "planned"
    },
    {
      quarter: "Q1 2027",
      title: "Miniaturized SafeBand v2",
      description: "Develop miniature PCB redesigns. Shrink bracelet dimensions by 35% and integrate flexible solar energy harvesting fibers.",
      status: "research"
    },
    {
      quarter: "Q2 2027",
      title: "Smart City Partnerships",
      description: "Partner with municipal transit agencies to integrate SafeBand relays into smart bus shelters and public emergency call boxes.",
      status: "future"
    }
  ];

  return (
    <section id="impact" className="relative py-24 px-6 bg-slate-950">
      
      {/* Background gradients */}
      <div className="absolute top-1/3 left-0 w-[300px] h-[300px] bg-purple-900/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[400px] h-[400px] bg-indigo-900/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* IMPACT SECTION */}
        <div className="mb-28">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="px-3 py-1 rounded-full bg-purple-950/60 border border-purple-800/40 text-purple-400 font-bold text-[10px] tracking-wider uppercase">
              Societal Impact
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-6 tracking-tight">
              Creating a Decentralized Safety Net
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              SafeBand is not just a gadget. It&apos;s a social solution that empowers communities to protect their vulnerable members autonomously.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {impacts.map((imp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel rounded-2xl p-8 border border-slate-900 flex flex-col items-center text-center relative overflow-hidden"
              >
                <div className="p-3 rounded-full bg-purple-950/40 border border-purple-900/20 w-fit mb-6">
                  {imp.icon}
                </div>
                <div className="text-4xl sm:text-5xl font-extrabold text-white mb-2 tracking-tight bg-gradient-to-r from-purple-400 to-indigo-300 bg-clip-text text-transparent">
                  {imp.stat}
                </div>
                <h3 className="text-base font-bold text-white mb-3">
                  {imp.label}
                </h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {imp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ROADMAP SECTION */}
        <div className="border-t border-slate-900 pt-24">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="px-3 py-1 rounded-full bg-purple-950/60 border border-purple-800/40 text-purple-400 font-bold text-[10px] tracking-wider uppercase">
              Future Roadmap
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-6 tracking-tight">
              Our Vision for SafeBand
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              Our hardware-software milestones show the plan for safety networks of tomorrow, driving safety innovations forward.
            </p>
          </div>

          {/* Timeline Grid */}
          <div className="relative max-w-4xl mx-auto">
            {/* Center Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-900 -translate-x-1/2 hidden md:block" />

            <div className="flex flex-col gap-12 relative">
              {milestones.map((ms, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className={`flex flex-col md:flex-row items-stretch md:justify-between relative ${
                      isLeft ? "" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Circle Pin on Center Line */}
                    <div className="absolute left-4 md:left-1/2 top-6 w-4 h-4 rounded-full border-4 border-slate-950 bg-purple-500 -translate-x-1/2 z-10 hidden md:block" />

                    {/* Card container */}
                    <div className="w-full md:w-[45%] pl-10 md:pl-0">
                      <div className="glass-panel rounded-2xl p-6 md:p-8 border border-slate-900 relative">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-950/40 border border-purple-900/20 text-purple-300 font-bold text-[9px] tracking-wider uppercase mb-4">
                          <Sparkles className="w-2.5 h-2.5" />
                          {ms.quarter}
                        </span>
                        
                        <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                          {ms.title}
                        </h3>
                        
                        <p className="text-slate-400 text-xs leading-relaxed">
                          {ms.description}
                        </p>
                      </div>
                    </div>

                    {/* Spacing holder for larger screens */}
                    <div className="w-[45%] hidden md:block" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
