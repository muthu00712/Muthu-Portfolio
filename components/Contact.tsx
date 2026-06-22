"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "cfb4c6bf-4fc3-4447-aeda-62f81a54e45d",
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 text-sm font-semibold tracking-widest uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="section-title text-white font-[var(--font-space)]">
            Contact <span className="gradient-text">Me</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">
            Have a question or want to work together? Feel free to reach out!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact Info (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                <Mail size={20} />
              </div>
              <div>
                <h4 className="text-white font-semibold font-[var(--font-space)]">Email</h4>
                <a href="mailto:anandhiravi1103@gmail.com" className="text-slate-400 text-sm hover:text-cyan-400 transition-colors break-all">
                  anandhiravi1103@gmail.com
                </a>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                <Phone size={20} />
              </div>
              <div>
                <h4 className="text-white font-semibold font-[var(--font-space)]">Phone</h4>
                <a href="tel:+919043680071" className="text-slate-400 text-sm hover:text-cyan-400 transition-colors">
                  +91 9043680071
                </a>
              </div>
            </div>

            <div className="glass-card p-6 flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-cyan-400/10 flex items-center justify-center text-cyan-400">
                <MapPin size={20} />
              </div>
              <div>
                <h4 className="text-white font-semibold font-[var(--font-space)]">Location</h4>
                <p className="text-slate-400 text-sm">Chennai, Tamil Nadu, India</p>
              </div>
            </div>

            <div className="glass-card p-6">
              <h4 className="text-white font-semibold mb-4 font-[var(--font-space)]">Follow Me</h4>
              <div className="flex gap-4">
                <a
                  href="https://www.linkedin.com/in/muthu-r-8b3474330"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg border border-cyan-400/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-all duration-200"
                >
                  <FaLinkedin size={18} />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg border border-cyan-400/20 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/5 transition-all duration-200"
                >
                  <FaGithub size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form (3 cols) */}
          <div className="lg:col-span-3">
            <div className="glass-card p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-slate-300 text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-slate-300 text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      required
                      placeholder="Your email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="form-input"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-slate-300 text-sm font-medium mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    required
                    placeholder="Message subject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="form-input"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-slate-300 text-sm font-medium mb-2">Message</label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    placeholder="Your message details..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="form-input resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-neon-solid w-full justify-center py-3.5 text-base"
                >
                  {status === "sending" ? (
                    "Sending Message..."
                  ) : status === "success" ? (
                    "Message Sent! 👍"
                  ) : (
                    <>
                      Send Message
                      <Send size={16} />
                    </>
                  )}
                </button>

                {status === "success" && (
                  <p className="text-green-400 text-sm text-center">
                    Thank you! Your message has been received successfully.
                  </p>
                )}

                {status === "error" && (
                  <p className="text-red-400 text-sm text-center">
                    Failed to send message. Please check your network or try again.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
