"use client";

import React, { useState, useEffect } from "react";
import { Shield, Menu, X } from "lucide-react";

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Home", id: "home" },
    { name: "Problem", id: "problem" },
    { name: "Solution", id: "solution" },
    { name: "Workflow", id: "workflow" },
    { name: "Features", id: "features" },
    { name: "Tech Stack", id: "techstack" },
    { name: "Impact & Roadmap", id: "impact" },
    { name: "Team & Contact", id: "team" }
  ];

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/85 backdrop-blur-md border-b border-indigo-950/40 py-4 shadow-xl"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 group-hover:scale-105 transition-transform duration-300 shadow-md">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-white via-indigo-200 to-purple-400 bg-clip-text text-transparent">
            SafeBand
          </span>
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-indigo-950/30">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 uppercase ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {item.name}
              </button>
            );
          })}
        </div>

        {/* CTA Button */}
        <div className="hidden lg:block">
          <button
            onClick={() => scrollToSection("contact-form")}
            className="relative px-5 py-2 rounded-full overflow-hidden group bg-gradient-to-r from-purple-600 to-indigo-600 font-semibold text-xs tracking-wider uppercase text-white shadow-lg shadow-purple-900/20 hover:shadow-purple-900/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <span className="relative z-10">Get SafeBand</span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-indigo-600 to-purple-600 transition-transform duration-500" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white transition-colors"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 top-[72px] bg-slate-950/98 backdrop-blur-lg z-40 transition-transform duration-300 lg:hidden flex flex-col px-6 py-8 gap-4 border-t border-slate-900 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className={`text-left py-3 px-4 rounded-xl text-sm font-semibold tracking-wider uppercase border-l-2 transition-all duration-300 ${
              activeSection === item.id
                ? "bg-gradient-to-r from-purple-950/40 to-indigo-950/20 border-purple-500 text-purple-300 font-bold"
                : "border-transparent text-slate-400 hover:text-white hover:bg-slate-900/50"
            }`}
          >
            {item.name}
          </button>
        ))}

        <button
          onClick={() => scrollToSection("contact-form")}
          className="mt-6 w-full py-4 text-center rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 font-bold text-sm tracking-widest uppercase text-white shadow-lg"
        >
          Get SafeBand Now
        </button>
      </div>
    </nav>
  );
}
