"use client";

import React from "react";
import { motion } from "framer-motion";
import { WifiOff, MapPin, Radio, Users, ShieldAlert, BatteryCharging } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <WifiOff className="w-6 h-6 text-purple-400" />,
      title: "100% Phone-Free & Offline",
      description: "Operates autonomously. Does not require cell reception, bluetooth sync, SIM cards, or data connections to send distress alerts.",
      metric: "0% dependency on cellular carrier networks"
    },
    {
      icon: <MapPin className="w-6 h-6 text-purple-400" />,
      title: "High-Precision GPS Tracking",
      description: "Onboard multi-GNSS receiver processes coordinates in real time. Sends exact location telemetry data down to 2.5 meters.",
      metric: "Dual-band L1/L5 high-accuracy GPS lock"
    },
    {
      icon: <Radio className="w-6 h-6 text-purple-400" />,
      title: "LoRa Peer Mesh Network",
      description: "Utilizes sub-GHz RF transceiver module. Propagates emergency signals up to 10km, jumping between nodes for infinite relay expansion.",
      metric: "Sub-GHz license-free ISM RF channels"
    },
    {
      icon: <Users className="w-6 h-6 text-purple-400" />,
      title: "Hyperlocal Community Alerts",
      description: "Instantly alerts nearby SafeBand users, community security groups, and active local nodes to ensure assistance within minutes.",
      metric: "Average dispatch alerts sent in < 1 sec"
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-purple-400" />,
      title: "Tamper & Cut Detection",
      description: "Features a continuous conductive ribbon inside the strap. If the band is sliced or forcibly removed, it immediately sends a priority distress alert.",
      metric: "Dynamic impedance-based loop tamper guard"
    },
    {
      icon: <BatteryCharging className="w-6 h-6 text-purple-400" />,
      title: "14-Day Battery Autonomy",
      description: "Powered by a rechargeable ultra-thin lithium polymer battery. Micro-optimized sleep mode ensures two weeks of standby safety.",
      metric: "350mAh LiPo / 150 hours active SOS telemetry"
    }
  ];

  return (
    <section id="features" className="relative py-24 px-6 bg-slate-950">
      
      {/* Background gradients */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-900/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-900/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="px-3 py-1 rounded-full bg-purple-950/60 border border-purple-800/40 text-purple-400 font-bold text-[10px] tracking-wider uppercase">
            Product Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-6 tracking-tight">
            Safety Redefined Through Hardware
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            Engineered with deep hardware integrations and ultra-low-power electronics to ensure continuous protection under the most demanding scenarios.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-panel glass-panel-hover rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between h-full group"
            >
              <div>
                <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-900/20 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                  {feature.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {feature.description}
                </p>
              </div>

              {/* Specs sub-badge */}
              <div className="pt-4 border-t border-slate-900/80 flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                <span className="text-[10px] text-slate-500 font-mono font-bold tracking-wide">
                  {feature.metric}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
