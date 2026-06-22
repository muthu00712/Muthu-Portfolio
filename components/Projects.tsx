"use client";
import { ExternalLink, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "ParkEase – Smart Parking Platform",
    description:
      "AI-powered parking platform that helps users find available parking spaces efficiently and reduces parking search time using intelligent algorithms.",
    tech: ["Python", "AI", "Database", "Web Technologies"],
    icon: "🅿️",
    featured: true,
    gradient: "from-cyan-500/10 to-blue-600/10",
    borderColor: "border-cyan-400/30",
    glowColor: "rgba(0, 212, 255, 0.15)",
    github: "https://github.com",
    live: "#",
    category: "AI / Full Stack",
  },
  {
    title: "Blockchain Ticket Verification",
    description:
      "A secure blockchain-based ticket verification platform that prevents ticket fraud and ensures authenticity during event entry with immutable records.",
    tech: ["Blockchain", "Web Development"],
    icon: "🔐",
    featured: true,
    gradient: "from-purple-500/10 to-blue-600/10",
    borderColor: "border-purple-400/30",
    glowColor: "rgba(124, 58, 237, 0.15)",
    github: "https://github.com",
    live: "#",
    category: "Blockchain",
  },
  {
    title: "Instagram Clone",
    description:
      "A social media application replicating core Instagram features including user profiles, posts, likes, comments, and full authentication system.",
    tech: ["HTML", "CSS", "JavaScript"],
    icon: "📸",
    featured: false,
    gradient: "from-pink-500/10 to-orange-500/10",
    borderColor: "border-pink-400/30",
    glowColor: "rgba(236, 72, 153, 0.15)",
    github: "https://github.com",
    live: "#",
    category: "Web Development",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">
            What I&apos;ve Built
          </p>
          <h2 className="section-title text-white font-[var(--font-space)]">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            A selection of projects that showcase my skills in AI, machine learning, and web development.
          </p>
        </div>

        {/* Featured projects */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {projects.filter((p) => p.featured).map((project) => (
            <ProjectCard key={project.title} project={project} large />
          ))}
        </div>

        {/* Other projects */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.filter((p) => !p.featured).map((project) => (
            <ProjectCard key={project.title} project={project} large={false} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  large,
}: {
  project: (typeof projects)[0];
  large: boolean;
}) {
  return (
    <div
      className={`glass-card p-6 group relative overflow-hidden ${large ? "md:p-8" : ""}`}
      style={{ borderColor: project.borderColor.replace("border-", "") }}
    >
      {/* Background gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl`}
      />

      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ boxShadow: `inset 0 0 60px ${project.glowColor}` }}
      />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{project.icon}</span>
            <div>
              <span className="text-xs font-medium text-slate-500 uppercase tracking-widest">
                {project.category}
              </span>
              {project.featured && (
                <div className="flex items-center gap-1">
                  <Star size={10} className="text-yellow-400 fill-yellow-400" />
                  <span className="text-xs text-yellow-400 font-medium">Featured</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex gap-2">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg border border-slate-600 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-200"
            >
              <FaGithub size={14} />
            </a>
            <a
              href={project.live}
              className="w-8 h-8 rounded-lg border border-slate-600 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all duration-200"
            >
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        <h3 className={`font-bold text-white mb-3 font-[var(--font-space)] ${large ? "text-xl" : "text-lg"}`}>
          {project.title}
        </h3>

        <p className={`text-slate-400 leading-relaxed mb-5 ${large ? "text-base" : "text-sm"}`}>
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span key={t} className="tech-badge">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
