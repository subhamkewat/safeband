"use client";

import React, { useState } from "react";
import { Cpu, Layout, Server, Database, ChevronRight, Activity } from "lucide-react";

export default function TechStack() {
  const [activeTab, setActiveTab] = useState<"hardware" | "software">("hardware");

  const hardwareStack = [
    {
      name: "ESP32-WROOM-32D",
      role: "Core Microcontroller Unit",
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      desc: "Dual-core Xtensa 32-bit LX6 MCU operating at 240MHz. Handles hardware interrupts, onboard telemetry cryptography, battery logging, and Bluetooth integrations.",
      details: ["Ultra-low-power sleep modes (< 15μA)", "Hardware cryptographic accelerators (AES, RSA)", "Built-in Wi-Fi & BLE for device pairing"]
    },
    {
      name: "RFM95W LoRa Transceiver",
      role: "Long-Range RF Communication",
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      desc: "Semtech SX1276-based module broadcasting over license-free sub-GHz ISM bands. Transmits distress messages through concrete, tunnels, and deep forests.",
      details: ["168 dB maximum link budget", "+20 dBm - 100 mW constant RF output", "Spreading factor: SF6 to SF12"]
    },
    {
      name: "NEO-M8N GPS Module",
      role: "Precision Satellite Telemetry",
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      desc: "High-precision GPS, GLONASS, and Galileo GNSS receiver module. Secures dual-channel satellite locks to determine coordinates in sub-optimal environments.",
      details: ["Real-time location accuracy up to 2.5m", "Cold starts: 26s / Hot starts: 1s", "Active patch antenna with integrated LNA"]
    }
  ];

  const softwareStack = [
    {
      name: "Node.js & Express",
      role: "Backend Processing Gateway",
      icon: <Server className="w-5 h-5 text-indigo-400" />,
      desc: "Real-time Node.js event broker server. Receives emergency packets from connected LoRa mesh gateways, runs geofencing logic, and triggers guardian notification APIs.",
      details: ["Twilio REST APIs for SMS & Voice dispatch", "WebSockets / Socket.io for live coordinate telemetry", "RESTful endpoints for emergency routing"]
    },
    {
      name: "MongoDB Database",
      role: "Distributed Storage Engine",
      icon: <Database className="w-5 h-5 text-indigo-400" />,
      desc: "NoSQL database hosting encrypted user profiles, guardian contacts, emergency alert event logs, and dynamic coordinates of active LoRa gateways.",
      details: ["Geospatial queries for local node matching", "Flexible document model for node routing logs", "Sub-millisecond query execution speeds"]
    },
    {
      name: "React / Next.js / Tailwind",
      role: "Frontend & Dispatch console",
      icon: <Layout className="w-5 h-5 text-indigo-400" />,
      desc: "Next.js dashboard console for emergency response squads, police command hubs, and investor demonstration. Features Framer Motion visual timelines.",
      details: ["React Hooks for live data synchronization", "Tailwind CSS v4 utility layout styling", "Responsive interfaces optimized for mobile/desktop"]
    }
  ];

  const currentStack = activeTab === "hardware" ? hardwareStack : softwareStack;

  return (
    <section id="techstack" className="relative py-24 px-6 bg-slate-900/10 border-y border-slate-900/50">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-purple-900/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[400px] bg-indigo-900/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="px-3 py-1 rounded-full bg-purple-950/60 border border-purple-800/40 text-purple-400 font-bold text-[10px] tracking-wider uppercase">
            Technology Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-6 tracking-tight">
            Built on Enterprise Architecture
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            SafeBand combines military-grade physical hardware components with highly responsive web technologies to create a resilient safety network.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-slate-950 border border-slate-800/80 p-1.5 rounded-full shadow-lg">
            <button
              onClick={() => setActiveTab("hardware")}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all duration-300 ${
                activeTab === "hardware"
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Cpu className="w-4 h-4" />
              Hardware Bracelet Stack
            </button>
            
            <button
              onClick={() => setActiveTab("software")}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all duration-300 ${
                activeTab === "software"
                  ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <Server className="w-4 h-4" />
              Cloud & Software Stack
            </button>
          </div>
        </div>

        {/* Dynamic Tech Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {currentStack.map((tech, idx) => (
            <div
              key={idx}
              className="glass-panel rounded-2xl p-8 flex flex-col justify-between border border-slate-800/80 hover:border-purple-800/30 transition-all duration-300 shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    {tech.role}
                  </span>
                  <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-900">
                    {tech.icon}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-4">
                  {tech.name}
                </h3>
                
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {tech.desc}
                </p>
              </div>

              {/* Specs Bullet Sub-panel */}
              <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-900/80">
                <div className="text-[9px] text-purple-400 font-extrabold uppercase tracking-widest mb-3 flex items-center gap-1.5">
                  <Activity className="w-3 h-3" />
                  Key Specifications
                </div>
                <ul className="flex flex-col gap-2">
                  {tech.details.map((detail, dIdx) => (
                    <li key={dIdx} className="text-xs text-slate-400 flex items-start gap-2 leading-relaxed">
                      <ChevronRight className="w-3.5 h-3.5 text-purple-500 shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
