"use client";
import { useState } from "react";
import { EXPERIENCE } from "@/lib/data";

export default function ExperienceSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="experience" className="relative py-32 px-6 overflow-hidden">
      <div
        className="absolute right-0 top-0 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ backgroundColor: "rgba(var(--color-secondary-rgb),0.03)" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="reveal flex items-center gap-4 mb-16">
          <span
            className="font-mono text-xs tracking-[0.4em] uppercase"
            style={{ color: "var(--color-secondary)" }}
          >
            04 / Experience
          </span>
          <div
            className="h-px flex-1 max-w-xs"
            style={{ backgroundColor: "rgba(var(--color-secondary-rgb),0.2)" }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Heading */}
          <div className="sticky top-32">
            <h2
              className="reveal font-display font-black leading-tight mb-6"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                color: "var(--color-third)",
                letterSpacing: "-0.03em",
              }}
            >
              Where I&apos;ve
              <br />
              <span style={{ color: "var(--color-secondary)" }}>Worked</span>
            </h2>
            <p
              className="reveal delay-200 font-body text-base leading-relaxed"
              style={{ color: "rgba(var(--color-third-rgb),0.5)" }}
            >
              Six years of turning ambitious ideas into polished products at
              companies that care about craft.
            </p>

            {/* Timeline dot visual */}
            <div className="reveal delay-300 mt-12 hidden md:flex flex-col gap-0">
              {EXPERIENCE.map((exp, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIdx(i)}
                  className="flex items-center gap-4 py-4 text-left group"
                >
                  <div className="flex flex-col items-center">
                    <div
                      className="w-3 h-3 rounded-full border-2 transition-all duration-300"
                      style={{
                        borderColor:
                          activeIdx === i
                            ? "var(--color-secondary)"
                            : "rgba(var(--color-third-rgb),0.15)",
                        backgroundColor:
                          activeIdx === i
                            ? "var(--color-secondary)"
                            : "transparent",
                      }}
                    />
                    {i < EXPERIENCE.length - 1 && (
                      <div
                        className="w-px flex-1 min-h-8"
                        style={{
                          backgroundColor:
                            activeIdx > i
                              ? "rgba(var(--color-secondary-rgb),0.4)"
                              : "rgba(var(--color-third-rgb),0.08)",
                        }}
                      />
                    )}
                  </div>
                  <span
                    className="font-display font-semibold text-lg transition-colors duration-300"
                    style={{
                      color:
                        activeIdx === i
                          ? "var(--color-secondary)"
                          : "rgba(var(--color-third-rgb),0.3)",
                    }}
                  >
                    {exp.company}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Experience cards */}
          <div className="space-y-6">
            {EXPERIENCE.map((exp, i) => (
              <div
                key={i}
                className={`reveal border clip-corner-lg p-8 transition-all duration-500 cursor-pointer ${
                  i % 2 === 0 ? "" : "delay-200"
                }`}
                style={{
                  borderColor:
                    activeIdx === i
                      ? "rgba(var(--color-secondary-rgb),0.4)"
                      : "rgba(var(--color-third-rgb),0.06)",
                  backgroundColor:
                    activeIdx === i
                      ? "rgba(var(--color-secondary-rgb),0.04)"
                      : "rgba(var(--color-third-rgb),0.01)",
                  transform: activeIdx === i ? "translateX(0)" : "translateX(0)",
                }}
                onClick={() => setActiveIdx(i)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3
                      className="font-display font-bold text-xl mb-1"
                      style={{ color: "var(--color-third)" }}
                    >
                      {exp.role}
                    </h3>
                    <span
                      className="font-mono text-sm"
                      style={{ color: "var(--color-secondary)" }}
                    >
                      {exp.company}
                    </span>
                  </div>
                  <span
                    className="font-mono text-xs shrink-0"
                    style={{ color: "rgba(var(--color-third-rgb),0.3)" }}
                  >
                    {exp.period}
                  </span>
                </div>

                <p
                  className="font-body text-sm leading-relaxed"
                  style={{ color: "rgba(var(--color-third-rgb),0.55)" }}
                >
                  {exp.description}
                </p>

                {/* Active indicator line */}
                <div
                  className="mt-6 h-px transition-all duration-500"
                  style={{
                    width: activeIdx === i ? "100%" : "0%",
                    backgroundColor: "var(--color-secondary)",
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
