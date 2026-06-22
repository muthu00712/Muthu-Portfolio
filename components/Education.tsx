"use client";
import { GraduationCap, Calendar, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/3 to-transparent" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Academic Background
          </p>
          <h2 className="section-title text-white font-[var(--font-space)]">
            My <span className="gradient-text">Education</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400/60 via-blue-500/40 to-transparent -translate-x-1/2" />

          <div className="space-y-12">
            {/* College */}
            <div className="relative md:grid md:grid-cols-2 md:gap-16 items-center">
              {/* Left card */}
              <div className="glass-card p-8 md:text-right group">
                <div className="flex items-center gap-3 md:justify-end mb-4">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center md:order-2">
                    <GraduationCap size={20} className="text-black" />
                  </div>
                  <span className="text-cyan-400 text-sm font-bold uppercase tracking-widest md:order-1">
                    Current
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-1 font-[var(--font-space)]">
                  Rajalakshmi Engineering College
                </h3>
                <p className="text-cyan-400 font-medium mb-1">
                  B.Tech – Artificial Intelligence & Data Science
                </p>
                <div className="flex items-center gap-2 text-slate-400 text-sm md:justify-end">
                  <Calendar size={14} />
                  2024 – 2028
                </div>
              </div>

              {/* Timeline dot */}
              <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg shadow-cyan-400/40 items-center justify-center z-10">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>

              {/* Right: Academic Scores */}
              <div className="mt-6 md:mt-0 space-y-4">
                <div className="glass-card p-5 group">
                  <div className="flex items-center gap-3 mb-4">
                    <Award size={18} className="text-yellow-400" />
                    <h4 className="font-bold text-white text-sm font-[var(--font-space)]">
                      Academic Achievements
                    </h4>
                  </div>

                  {[
                    { label: "10th Standard", score: "92.33%", color: "#00d4ff" },
                    { label: "12th Standard", score: "93.33%", color: "#00fff5" },
                  ].map((item) => (
                    <div key={item.label} className="mb-4 last:mb-0">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-slate-300 font-medium">{item.label}</span>
                        <span className="font-bold" style={{ color: item.color }}>
                          {item.score}
                        </span>
                      </div>
                      <div className="skill-bar-bg">
                        <div
                          className="skill-bar-fill"
                          style={{
                            width: item.score,
                            background: `linear-gradient(90deg, ${item.color}, ${item.color}88)`,
                            boxShadow: `0 0 8px ${item.color}66`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="glass-card p-5">
                  <h4 className="font-bold text-white text-sm mb-3 font-[var(--font-space)]">
                    Focus Areas
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Artificial Intelligence",
                      "Machine Learning",
                      "Data Science",
                      "Python",
                      "Deep Learning",
                    ].map((tag) => (
                      <span key={tag} className="tech-badge text-xs">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
