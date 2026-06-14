"use client";

import React, { useState } from "react";
import { MapPin, Send, CheckCircle } from "lucide-react";

export default function TeamContact() {
  const [formData, setFormData] = useState({ name: "", email: "", role: "Hackathon Judge", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const team = [
    {
      name: "Subham Kewat",
      role: "Team Lead & Product Strategist",
      bio: "Production Engineering student passionate about building technology-driven social impact solutions. Responsible for product vision, workflow design, and project coordination.",
      imgLetter: "S"
    },
    {
      name: "Embedded Systems Developer",
      role: "Hardware & IoT Development",
      bio: "Focused on ESP32 programming, LoRa communication protocols, GPS integration, and wearable device architecture.",
      imgLetter: "E"
    },
    {
      name: "Full Stack Developer",
      role: "Software & Cloud Development",
      bio: "Responsible for developing the SafeBand dashboard, backend services, database integration, and future mobile application support.",
      imgLetter: "F"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: "", email: "", role: "Hackathon Judge", message: "" });
      }, 5000);
    }
  };

  return (
    <section id="team" className="relative py-24 px-6 bg-slate-950">
      
      {/* Background gradients */}
      <div className="absolute top-1/4 right-0 w-[300px] h-[300px] bg-purple-900/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[300px] h-[300px] bg-indigo-900/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* TEAM GRID */}
        <div className="mb-28">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="px-3 py-1 rounded-full bg-purple-950/60 border border-purple-800/40 text-purple-400 font-bold text-[10px] tracking-wider uppercase">
              The Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-6 tracking-tight">
              Meet the SafeBand Developers
            </h2>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              We are a team of student developers and engineering innovators building offline safety tools.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="glass-panel rounded-2xl p-8 border border-slate-900 flex flex-col items-center text-center group hover:border-purple-800/30 transition-colors"
              >
                {/* Visual Letter Avatar */}
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white text-xl font-black mb-6 group-hover:scale-105 transition-transform duration-300 shadow-md">
                  {member.imgLetter}
                </div>
                
                <h3 className="text-lg font-bold text-white mb-1">
                  {member.name}
                </h3>
                
                <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider mb-4 block">
                  {member.role}
                </span>
                
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CONTACT & SUBMISSION FORM */}
        <div id="contact-form" className="border-t border-slate-900 pt-24 max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="px-3 py-1 rounded-full bg-indigo-950/60 border border-indigo-900/40 text-indigo-400 font-bold text-[10px] tracking-wider uppercase">
              Inquire
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-4 mb-4 tracking-tight">
              Get in Touch
            </h2>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              Interested in collaborating, mentoring, testing the prototype, or learning more about SafeBand? We&apos;d love to hear from you.
            </p>
          </div>

          {/* Contact form panel */}
          <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-950/5 rounded-full blur-[100px] pointer-events-none" />
            
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <CheckCircle className="w-16 h-16 text-emerald-400 mb-6 animate-bounce" />
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent Successfully!</h3>
                <p className="text-slate-400 text-sm max-w-md">
                  Thank you for reaching out to SafeBand. We have received your inquiry and our team will respond to you within 24-48 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-900 text-slate-200 text-sm font-semibold focus:outline-none focus:border-purple-600 transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-900 text-slate-200 text-sm font-semibold focus:outline-none focus:border-purple-600 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Inquiry Type</label>
                    <select
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-900 text-slate-400 text-sm font-semibold focus:outline-none focus:border-purple-600 transition-colors cursor-pointer"
                    >
                      <option value="Hackathon Judge">Hackathon Judge</option>
                      <option value="Mentor">Mentor</option>
                      <option value="Potential User">Potential User</option>
                      <option value="Collaboration Opportunity">Collaboration Opportunity</option>
                      <option value="Media Inquiry">Media Inquiry</option>
                      <option value="General Question">General Question</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2 justify-end">
                    <span className="text-[9px] text-slate-500 font-bold flex items-center gap-1.5 leading-relaxed">
                      <MapPin className="w-3.5 h-3.5 text-purple-500" />
                      HQ: Bengaluru, Karnataka, India
                    </span>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Message</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us how you would like to connect or collaborate..."
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-900 text-slate-200 text-sm font-semibold focus:outline-none focus:border-purple-600 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-4 py-4 w-full rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 font-bold text-sm tracking-widest uppercase text-white shadow-xl shadow-purple-950/20 hover:shadow-purple-900/40 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
