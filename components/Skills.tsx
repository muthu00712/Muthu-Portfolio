"use client";
import { useEffect, useRef, useState } from "react";

const skillGroups = [
  {
    category: "Programming Languages",
    icon: "💻",
    color: "#00d4ff",
    skills: [
      { name: "Python", level: 85 },
      { name: "Java", level: 65 },
      { name: "C", level: 70 },
    ],
  },
  {
    category: "Data Science & ML",
    icon: "🤖",
    color: "#00fff5",
    skills: [
      { name: "Machine Learning", level: 75 },
      { name: "Data Analysis", level: 80 },
      { name: "Pandas", level: 78 },
      { name: "NumPy", level: 76 },
      { name: "Scikit-Learn", level: 70 },
    ],
  },
  {
    category: "Database",
    icon: "🗄️",
    color: "#7c3aed",
    skills: [
      { name: "SQL", level: 72 },
      { name: "MySQL", level: 70 },
    ],
  },
  {
    category: "Web Development",
    icon: "🌐",
    color: "#0066ff",
    skills: [
      { name: "HTML", level: 85 },
      { name: "CSS", level: 80 },
      { name: "JavaScript", level: 72 },
      { name: "Git & GitHub", level: 78 },
    ],
  },
  {
    category: "Tools",
    icon: "🛠️",
    color: "#10b981",
    skills: [
      { name: "Jupyter Notebook", level: 82 },
      { name: "VS Code", level: 90 },
    ],
  },
];

function SkillBar({ name, level, color }: { name: string; level: number; color: string }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), 200);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-slate-300 text-sm font-medium">{name}</span>
        <span className="text-xs font-bold" style={{ color }}>{level}%</span>
      </div>
      <div className="skill-bar-bg">
        <div
          className="skill-bar-fill"
          style={{
            width: `${width}%`,
            background: `linear-gradient(90deg, ${color}, ${color}aa)`,
            boxShadow: `0 0 10px ${color}66`,
            transition: "width 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
          }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/3 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">
            What I Work With
          </p>
          <h2 className="section-title text-white font-[var(--font-space)]">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            A comprehensive overview of my technical skills across AI, data science, and development.
          </p>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <div key={group.category} className="glass-card p-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{group.icon}</span>
                <h3
                  className="font-bold text-base font-[var(--font-space)]"
                  style={{ color: group.color }}
                >
                  {group.category}
                </h3>
              </div>
              <div className="space-y-4">
                {group.skills.map((skill) => (
                  <SkillBar key={skill.name} {...skill} color={group.color} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tech badges row */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 text-sm mb-6 uppercase tracking-widest">Technologies I Use</p>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Python", "Machine Learning", "Pandas", "NumPy", "Scikit-Learn",
              "SQL", "MySQL", "HTML", "CSS", "JavaScript", "Git", "GitHub",
              "Jupyter", "VS Code", "Java", "C",
            ].map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
