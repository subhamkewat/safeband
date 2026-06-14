"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSolution from "@/components/ProblemSolution";
import InteractiveWorkflow from "@/components/InteractiveWorkflow";
import Features from "@/components/Features";
import TechStack from "@/components/TechStack";
import ImpactRoadmap from "@/components/ImpactRoadmap";
import GithubDemo from "@/components/GithubDemo";
import TeamContact from "@/components/TeamContact";
import MVPDisclaimer from "@/components/MVPDisclaimer";
import { Shield } from "lucide-react";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = [
      { id: "home", selector: "#home" },
      { id: "problem", selector: "#problem" },
      { id: "solution", selector: "#solution" },
      { id: "workflow", selector: "#workflow" },
      { id: "features", selector: "#features" },
      { id: "techstack", selector: "#techstack" },
      { id: "impact", selector: "#impact" },
      { id: "team", selector: "#team" }
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200; // offset for sticky navbar

      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    // run once on mount
    handleScroll();
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <Navbar activeSection={activeSection} />
      
      <main className="flex-grow">
        <Hero />
        <ProblemSolution />
        <InteractiveWorkflow />
        <Features />
        <TechStack />
        <ImpactRoadmap />
        <GithubDemo />
        <TeamContact />
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-16 px-6 text-slate-500 font-semibold text-xs relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6 items-start">
          {/* Logo & Description */}
          <div className="md:col-span-5 flex flex-col gap-4 text-left">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600">
                <Shield className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-sm font-extrabold text-white tracking-wider">
                SafeBand
              </span>
            </div>
            <p className="text-slate-400 text-xs font-semibold leading-relaxed max-w-sm">
              Empowering safety through decentralized emergency communication. Offline, resilient, and community-driven.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-4 flex flex-col gap-4 text-left">
            <span className="text-[10px] text-white font-extrabold uppercase tracking-widest">
              Quick Links
            </span>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-slate-400">
              <li>
                <a href="#home" className="hover:text-purple-400 transition-colors">Home</a>
              </li>
              <li>
                <a href="#features" className="hover:text-purple-400 transition-colors">Features</a>
              </li>
              <li>
                <a href="#workflow" className="hover:text-purple-400 transition-colors">Workflow</a>
              </li>
              <li>
                <a href="#techstack" className="hover:text-purple-400 transition-colors">Technology</a>
              </li>
              <li>
                <a href="#impact" className="hover:text-purple-400 transition-colors">Impact</a>
              </li>
              <li>
                <a href="#contact-form" className="hover:text-purple-400 transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          {/* Submission and Copyright info */}
          <div className="md:col-span-3 flex flex-col gap-4 text-left md:text-right md:items-end">
            <div className="px-3 py-1 rounded-md bg-indigo-950/40 border border-indigo-900/30 text-indigo-300 font-extrabold text-[9px] tracking-wider uppercase w-fit">
              Built for Hackathon Round 2 Submission
            </div>
            <div className="text-[10px] text-slate-500 font-bold mt-2">
              &copy; 2026 SafeBand. All Rights Reserved.
            </div>
          </div>
        </div>
      </footer>

      <MVPDisclaimer />
    </>
  );
}
