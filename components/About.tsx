"use client";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Get to Know Me
          </p>
          <h2 className="section-title text-white font-[var(--font-space)]">
            About <span className="gradient-text">Me</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left – Main bio */}
          <div className="glass-card p-8 space-y-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-12 rounded-full bg-gradient-to-b from-cyan-400 to-blue-500" />
              <div>
                <h3 className="text-xl font-bold text-white font-[var(--font-space)]">
                  Muthukutti R
                </h3>
                <p className="text-cyan-400 text-sm">AI & Data Science Student</p>
              </div>
            </div>
            <p className="text-slate-300 leading-relaxed text-base">
              I am an Artificial Intelligence &amp; Data Science student at{" "}
              <span className="text-cyan-400 font-medium">Rajalakshmi Engineering College</span>{" "}
              with a strong interest in Machine Learning, Data Analysis, Python Development, and Full Stack Web Development.
            </p>
            <p className="text-slate-300 leading-relaxed text-base">
              I enjoy building practical solutions that solve real-world problems and continuously improving my technical skills through projects and certifications.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { label: "Name", value: "Muthukutti R" },
                { label: "Email", value: "anandhiravi1103@gmail.com" },
                { label: "Location", value: "Chennai, Tamil Nadu" },
                { label: "Status", value: "Open to Internships" },
              ].map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="text-slate-500 text-xs uppercase tracking-widest">{item.label}</p>
                  <p className="text-slate-200 text-sm font-medium break-all">{item.value}</p>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-neon-solid inline-flex mt-4">
              Let&apos;s Connect
            </a>
          </div>

          {/* Right – What I do cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              {
                icon: "🤖",
                title: "Machine Learning",
                desc: "Building predictive models using Scikit-Learn, Pandas, and NumPy on real-world datasets.",
                color: "cyan",
              },
              {
                icon: "📊",
                title: "Data Analysis",
                desc: "Exploring and visualizing data to extract meaningful insights and patterns.",
                color: "blue",
              },
              {
                icon: "🐍",
                title: "Python Development",
                desc: "Writing clean, efficient Python code for automation, scripting, and AI projects.",
                color: "purple",
              },
              {
                icon: "🌐",
                title: "Web Development",
                desc: "Creating responsive web applications with HTML, CSS, and JavaScript.",
                color: "green",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass-card p-5 group cursor-default"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <h4 className="text-white font-semibold mb-2 font-[var(--font-space)]">
                  {item.title}
                </h4>
                <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
