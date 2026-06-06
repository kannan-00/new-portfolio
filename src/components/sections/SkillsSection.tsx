"use client";
import { useState, useEffect } from "react";
import { SKILLS, MARQUEE_SKILLS } from "@/lib/data";

type Category = "all" | "frontend" | "backend" | "tools";

export default function SkillsSection() {
  const [active, setActive] = useState<Category>("all");

  const filtered =
    active === "all" ? SKILLS : SKILLS.filter((s) => s.category === active);

  useEffect(() => {
    const elements = document.querySelectorAll("#skills .reveal");
    elements.forEach((el) => {
      el.classList.add("visible");
    });
  }, [active]);

  return (
    <section id="skills" className="relative py-32 px-6 overflow-hidden">
      {/* Glow */}
      <div
        className="absolute -left-40 bottom-0 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{ backgroundColor: "rgba(var(--color-secondary-rgb),0.04)" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="reveal flex items-center gap-4 mb-16">
          <span
            className="font-mono text-xs tracking-[0.4em] uppercase"
            style={{ color: "var(--color-secondary)" }}
          >
            02 / Skills
          </span>
          <div
            className="h-px flex-1 max-w-xs"
            style={{ backgroundColor: "rgba(var(--color-secondary-rgb),0.2)" }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Heading */}
          <div>
            <h2
              className="reveal font-display font-black leading-tight"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                color: "var(--color-third)",
                letterSpacing: "-0.03em",
              }}
            >
              My
              <br />
              <span style={{ color: "var(--color-secondary)" }}>Toolkit</span>
            </h2>
            <p
              className="reveal delay-200 mt-6 font-body text-lg leading-relaxed"
              style={{ color: "rgba(var(--color-third-rgb),0.55)" }}
            >
              A curated stack I rely on to ship products that are fast,
              accessible, and a pleasure to use.
            </p>

            {/* Filter tabs */}
            <div className="reveal delay-300 flex flex-wrap gap-2 mt-8">
              {(["all", "frontend", "backend", "tools"] as Category[]).map(
                (cat) => (
                  <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    className="px-4 py-1.5 clip-corner font-mono text-xs tracking-widest uppercase border transition-all duration-300"
                    style={{
                      borderColor:
                        active === cat
                          ? "var(--color-secondary)"
                          : "rgba(var(--color-third-rgb),0.15)",
                      backgroundColor:
                        active === cat
                          ? "var(--color-secondary)"
                          : "transparent",
                      color:
                        active === cat
                          ? "var(--color-primary)"
                          : "rgba(var(--color-third-rgb),0.5)",
                    }}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Skill bars */}
          <div className="space-y-5">
            {filtered.map((skill, i) => (
              <div
                key={skill.name}
                className="reveal"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex justify-between items-center mb-2">
                  <span
                    className="font-body text-sm font-medium"
                    style={{ color: "var(--color-third)" }}
                  >
                    {skill.name}
                  </span>
                  <span
                    className="font-mono text-xs"
                    style={{ color: "var(--color-secondary)" }}
                  >
                    {skill.level}%
                  </span>
                </div>
                <div
                  className="h-1 w-full rounded-full overflow-hidden"
                  style={{ backgroundColor: "rgba(var(--color-third-rgb),0.06)" }}
                >
                  <div
                    className="h-full rounded-full transition-all duration-1000 ease-out"
                    style={{
                      width: `${skill.level}%`,
                      background:
                        "linear-gradient(90deg, var(--color-secondary), rgba(var(--color-secondary-rgb),0.4))",
                      transitionDelay: `${i * 60 + 200}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee strip */}
      <div
        className="mt-24 overflow-hidden border-y py-4"
        style={{ borderColor: "rgba(var(--color-secondary-rgb),0.1)" }}
      >
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((s, i) => (
            <span
              key={i}
              className="font-display text-2xl font-bold italic shrink-0"
              style={{
                color:
                  i % 3 === 0
                    ? "var(--color-secondary)"
                    : "rgba(var(--color-third-rgb),0.12)",
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
