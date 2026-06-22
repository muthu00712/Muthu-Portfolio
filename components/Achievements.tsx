"use client";
import { Download, FileText } from "lucide-react";

const achievements = [
  {
    icon: "🚀",
    title: "Built Multiple AI & Web Projects",
    description:
      "Developed 4+ real-world projects spanning AI-powered platforms, blockchain systems, social media clones, and ML prediction models.",
    color: "#00d4ff",
  },
  {
    icon: "📚",
    title: "Active Learner in Data Science & ML",
    description:
      "Continuously expanding knowledge through courses, certifications, and hands-on experimentation with real datasets.",
    color: "#00fff5",
  },
  {
    icon: "🐍",
    title: "Strong Python & Data Analysis Foundation",
    description:
      "Proficient in Python ecosystem including Pandas, NumPy, and Scikit-Learn for data manipulation and model building.",
    color: "#7c3aed",
  },
  {
    icon: "📜",
    title: "Industry Certifications",
    description:
      "Earned multiple certifications including NPTEL, Celonis, MongoDB, and completed a comprehensive Data Science Bootcamp.",
    color: "#10b981",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/3 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Milestones
          </p>
          <h2 className="section-title text-white font-[var(--font-space)]">
            My <span className="gradient-text">Achievements</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {achievements.map((ach, i) => (
            <div key={i} className="glass-card p-7 group flex gap-5">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                style={{ background: `${ach.color}15`, border: `1px solid ${ach.color}30` }}
              >
                {ach.icon}
              </div>
              <div>
                <h3
                  className="font-bold text-white mb-2 font-[var(--font-space)]"
                  style={{}}
                >
                  {ach.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {ach.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Resume CTA */}
        <div id="resume" className="text-center">
          <div className="glass-card max-w-2xl mx-auto p-10 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-600/5 rounded-2xl" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center mx-auto mb-6">
                <FileText size={28} className="text-black" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 font-[var(--font-space)]">
                Download My Resume
              </h3>
              <p className="text-slate-400 mb-8 max-w-md mx-auto">
                Get a detailed overview of my skills, projects, education, and certifications in a well-formatted PDF.
              </p>
              <a
                href="/resume.pdf"
                download
                className="btn-neon-solid text-base px-8 py-3"
              >
                <Download size={18} />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
