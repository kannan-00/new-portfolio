"use client";
import { useState } from "react";
import { PERSONAL_INFO } from "@/lib/data";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const inputStyle = {
    backgroundColor: "rgba(var(--color-third-rgb),0.03)",
    borderColor: "rgba(var(--color-third-rgb),0.1)",
    color: "var(--color-third)",
  };

  const focusStyle = {
    outline: "none",
    borderColor: "var(--color-secondary)",
  };

  return (
    <section id="contact" className="relative py-32 px-6 overflow-hidden">
      {/* Glow */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none"
        style={{ backgroundColor: "rgba(var(--color-secondary-rgb),0.04)" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="reveal flex items-center gap-4 mb-16">
          <span
            className="font-mono text-xs tracking-[0.4em] uppercase"
            style={{ color: "var(--color-secondary)" }}
          >
            05 / Contact
          </span>
          <div
            className="h-px flex-1 max-w-xs"
            style={{ backgroundColor: "rgba(var(--color-secondary-rgb),0.2)" }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left */}
          <div>
            <h2
              className="reveal font-display font-black leading-tight mb-8"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                color: "var(--color-third)",
                letterSpacing: "-0.03em",
              }}
            >
              Let&apos;s
              <br />
              <span style={{ color: "var(--color-secondary)" }}>Talk.</span>
            </h2>
            <p
              className="reveal delay-200 font-body text-lg leading-relaxed mb-10"
              style={{ color: "rgba(var(--color-third-rgb),0.55)" }}
            >
              Whether you have a project in mind, want to collaborate, or just
              say hello — my inbox is always open.
            </p>

            {/* Links */}
            <div className="reveal delay-300 space-y-4">
              {[
                { label: "Email", value: PERSONAL_INFO.email, href: `mailto:${PERSONAL_INFO.email}` },
                { label: "LinkedIn", value: "linkedin.com/in/kannan-ravi-32a121378", href: PERSONAL_INFO.linkedin },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between group border-b py-3 transition-all duration-300"
                  style={{ borderColor: "rgba(var(--color-third-rgb),0.06)" }}
                >
                  <span
                    className="font-mono text-xs tracking-widest uppercase"
                    style={{ color: "rgba(var(--color-third-rgb),0.3)" }}
                  >
                    {link.label}
                  </span>
                  <span
                    className="font-body text-sm transition-colors duration-300 group-hover:text-secondary"
                    style={{ color: "var(--color-third)" }}
                    onMouseEnter={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "var(--color-secondary)")
                    }
                    onMouseLeave={(e) =>
                      ((e.target as HTMLElement).style.color =
                        "var(--color-third)")
                    }
                  >
                    {link.value} ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="reveal-right">
            <form
              onSubmit={handleSubmit}
              className="border clip-corner-lg p-8 space-y-6"
              style={{ borderColor: "rgba(var(--color-secondary-rgb),0.15)" }}
            >
              <div>
                <label
                  className="block font-mono text-xs tracking-widest uppercase mb-2"
                  style={{ color: "rgba(var(--color-third-rgb),0.4)" }}
                >
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, name: e.target.value }))
                  }
                  className="w-full px-4 py-3 border font-body text-sm clip-corner transition-all duration-300"
                  style={inputStyle}
                  onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                  onBlur={(e) =>
                    Object.assign(e.target.style, {
                      outline: "none",
                      borderColor: "rgba(var(--color-third-rgb),0.1)",
                    })
                  }
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  className="block font-mono text-xs tracking-widest uppercase mb-2"
                  style={{ color: "rgba(var(--color-third-rgb),0.4)" }}
                >
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, email: e.target.value }))
                  }
                  className="w-full px-4 py-3 border font-body text-sm clip-corner transition-all duration-300"
                  style={inputStyle}
                  onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                  onBlur={(e) =>
                    Object.assign(e.target.style, {
                      outline: "none",
                      borderColor: "rgba(var(--color-third-rgb),0.1)",
                    })
                  }
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label
                  className="block font-mono text-xs tracking-widest uppercase mb-2"
                  style={{ color: "rgba(var(--color-third-rgb),0.4)" }}
                >
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, message: e.target.value }))
                  }
                  className="w-full px-4 py-3 border font-body text-sm clip-corner transition-all duration-300 resize-none"
                  style={inputStyle}
                  onFocus={(e) => Object.assign(e.target.style, focusStyle)}
                  onBlur={(e) =>
                    Object.assign(e.target.style, {
                      outline: "none",
                      borderColor: "rgba(var(--color-third-rgb),0.1)",
                    })
                  }
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full btn-magnetic clip-corner py-4 font-mono text-sm tracking-widest uppercase font-semibold transition-all duration-300"
                style={{
                  backgroundColor: sent ? "rgba(var(--color-secondary-rgb),0.2)" : "var(--color-secondary)",
                  color: sent ? "var(--color-secondary)" : "var(--color-primary)",
                  border: sent ? "1px solid var(--color-secondary)" : "none",
                }}
              >
                <span>{sent ? "✓ Message Sent!" : "Send Message"}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
