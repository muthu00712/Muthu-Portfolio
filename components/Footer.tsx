"use client";
import { Zap } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-cyan-500/10 bg-[#020408] py-12 relative overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-cyan-500/3 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="flex items-center justify-center gap-2 mb-6 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center group-hover:shadow-lg group-hover:shadow-cyan-500/40 transition-all duration-300">
            <Zap size={16} className="text-black" />
          </div>
          <span className="font-bold text-lg gradient-text font-[var(--font-space)]">
            Muthukutti R<span className="text-cyan-400">.</span>
          </span>
        </div>

        <p className="text-slate-400 text-sm max-w-md mx-auto mb-8 leading-relaxed">
          &ldquo;Building intelligent solutions through Artificial Intelligence, Data Science, and Modern Web Development.&rdquo;
        </p>

        <div className="border-t border-slate-800/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} Muthukutti R. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
