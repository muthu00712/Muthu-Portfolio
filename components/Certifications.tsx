"use client";
import { ExternalLink, Award } from "lucide-react";

const certifications = [
  {
    name: "NPTEL Certification",
    issuer: "NPTEL – IIT",
    icon: "🎓",
    color: "#00d4ff",
    borderColor: "rgba(0,212,255,0.3)",
    description: "Completed NPTEL online course with certification from IIT.",
    link: "#",
  },
  {
    name: "Celonis Certification",
    issuer: "Celonis Academy",
    icon: "⚙️",
    color: "#00fff5",
    borderColor: "rgba(0,255,245,0.3)",
    description: "Process mining and business intelligence certification.",
    link: "#",
  },
  {
    name: "MongoDB Certification",
    issuer: "MongoDB University",
    icon: "🍃",
    color: "#10b981",
    borderColor: "rgba(16,185,129,0.3)",
    description: "Database management and NoSQL fundamentals certification.",
    link: "#",
  },
  {
    name: "Complete Data Science Bootcamp",
    issuer: "Online Learning Platform",
    icon: "📊",
    color: "#7c3aed",
    borderColor: "rgba(124,58,237,0.3)",
    description: "End-to-end Data Science with Python, statistics, and ML models.",
    link: "#",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Professional Development
          </p>
          <h2 className="section-title text-white font-[var(--font-space)]">
            <span className="gradient-text">Certifications</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Continuous learning through industry-recognized certifications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert.name}
              className="glass-card p-6 group relative overflow-hidden"
              style={{ borderColor: cert.borderColor }}
            >
              {/* Glow effect */}
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at center, ${cert.color}10, transparent 70%)` }}
              />

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-4xl group-hover:scale-110 transition-transform duration-300">
                    {cert.icon}
                  </span>
                  <Award size={16} style={{ color: cert.color }} />
                </div>

                <h3
                  className="font-bold text-base text-white mb-1 font-[var(--font-space)]"
                >
                  {cert.name}
                </h3>
                <p className="text-sm mb-3" style={{ color: cert.color }}>
                  {cert.issuer}
                </p>
                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  {cert.description}
                </p>

                <a
                  href={cert.link}
                  className="inline-flex items-center gap-1 text-xs font-medium transition-colors duration-200 hover:underline"
                  style={{ color: cert.color }}
                >
                  View Certificate
                  <ExternalLink size={11} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
