"use client";
import { useEffect, useRef } from "react";
import { Download, ArrowDown, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; color: string;
    }[] = [];

    const colors = ["#00d4ff", "#00fff5", "#7c3aed", "#0066ff"];

    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.6 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });

      // Draw connections
      ctx.globalAlpha = 1;
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach((p2) => {
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = "#00d4ff";
            ctx.globalAlpha = (1 - dist / 120) * 0.15;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="particles-bg opacity-60" />

      {/* Glow orbs */}
      <div
        className="glow-orb w-[600px] h-[600px] bg-cyan-500/10 -top-40 -left-40"
        style={{ position: "absolute" }}
      />
      <div
        className="glow-orb w-[400px] h-[400px] bg-blue-600/10 -bottom-20 -right-20"
        style={{ position: "absolute" }}
      />
      <div
        className="glow-orb w-[300px] h-[300px] bg-purple-600/8 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ position: "absolute" }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left – Text */}
          <div className="order-2 lg:order-1">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 text-cyan-400 text-sm font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Open to Internships &amp; Opportunities
            </div>

            <h1 className="section-title mb-4 text-white font-[var(--font-space)]">
              Hi, I&apos;m{" "}
              <span className="gradient-text">Muthukutti R</span>
            </h1>

            <div className="flex flex-wrap gap-2 mb-6">
              {["AI & Data Science Student", "Python Developer", "ML Enthusiast"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-sm font-medium text-cyan-300 border border-cyan-400/25 rounded-full bg-cyan-400/5"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            <p className="text-slate-300 text-lg leading-relaxed mb-4 max-w-xl">
              &ldquo;Passionate about building AI-powered applications, analyzing data, and
              solving real-world problems through technology.&rdquo;
            </p>

            <div className="flex items-center gap-3 text-sm text-slate-400 mb-10">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xs">
                REC
              </div>
              <div>
                <span className="text-slate-200 font-medium">Rajalakshmi Engineering College</span>
                <br />
                B.Tech AI &amp; Data Science · 2024 – 2028
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-10">
              <a href="#projects" className="btn-neon-solid">
                View Projects
                <ArrowDown size={16} />
              </a>
              <a
                href="/resume.pdf"
                download
                className="btn-neon"
              >
                <Download size={16} />
                Download Resume
              </a>
              <a href="#contact" className="btn-neon">
                <Mail size={16} />
                Contact Me
              </a>
            </div>

            {/* Social */}
            <div className="flex items-center gap-4">
              <span className="text-slate-500 text-sm">Find me on</span>
              <div className="flex gap-3">
                <a
                  href="https://www.linkedin.com/in/muthu-r-8b3474330"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg border border-cyan-400/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-all duration-200"
                >
                  <FaLinkedin size={16} />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg border border-cyan-400/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-all duration-200"
                >
                  <FaGithub size={16} />
                </a>
                <a
                  href="mailto:anandhiravi1103@gmail.com"
                  className="w-9 h-9 rounded-lg border border-cyan-400/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-all duration-200"
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Right – Avatar */}
          <div className="order-1 lg:order-2 flex justify-center">
            <div className="relative">
              {/* Rotating ring */}
              <div
                className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/20 animate-spin-slow"
                style={{ margin: "-24px" }}
              />
              <div
                className="absolute inset-0 rounded-full border border-cyan-400/10 animate-spin-slow"
                style={{ margin: "-48px", animationDirection: "reverse", animationDuration: "30s" }}
              />

              {/* Glow behind avatar */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-600/20 blur-3xl scale-110" />

              {/* Avatar container */}
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-full border-2 border-cyan-400/30 overflow-hidden animate-pulse-neon">
                <img
                  src="/avatar.png"
                  alt="Muthukutti R – AI & Data Science Student"
                  className="object-cover object-top w-full h-full"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/30 via-transparent to-transparent" />
              </div>

              {/* Floating badge cards */}
              <div className="absolute -top-4 -right-8 glass-card px-3 py-2 text-xs font-medium text-cyan-400 border-cyan-400/30">
                🤖 AI Developer
              </div>
              <div className="absolute -bottom-4 -left-8 glass-card px-3 py-2 text-xs font-medium text-green-400 border-green-400/30">
                📊 Data Scientist
              </div>
              <div className="absolute top-1/2 -right-12 glass-card px-3 py-2 text-xs font-medium text-purple-400 border-purple-400/30">
                🐍 Python
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 transition-colors duration-200"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <div className="w-5 h-8 border-2 border-slate-600 rounded-full flex items-start justify-center p-1 hover:border-cyan-400 transition-colors duration-200">
          <div className="w-1 h-2 bg-cyan-400 rounded-full animate-bounce" />
        </div>
      </a>
    </section>
  );
}
