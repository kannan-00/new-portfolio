"use client";
import { useEffect, useState } from "react";

export default function IntroAnimation({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const [phase, setPhase] = useState<"loading" | "reveal" | "exit">("loading");
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Count up 0 → 100
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 24);

    const revealTimer = setTimeout(() => setPhase("reveal"), 1400);
    const exitTimer = setTimeout(() => setPhase("exit"), 2600);
    const doneTimer = setTimeout(() => onComplete(), 3300);

    return () => {
      clearInterval(interval);
      clearTimeout(revealTimer);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-primary transition-transform duration-700 ease-in-out ${
        phase === "exit" ? "-translate-y-full" : "translate-y-0"
      }`}
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* Grid lines */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* Top bar */}
      <div className="absolute top-8 left-8 right-8 flex justify-between items-center">
        <span
          className="font-mono text-xs tracking-widest uppercase"
          style={{ color: "var(--color-secondary)", opacity: 0.6 }}
        >
          Portfolio
        </span>
        <span
          className="font-mono text-xs tracking-widest"
          style={{ color: "var(--color-third)", opacity: 0.4 }}
        >
          v2025
        </span>
      </div>

      {/* Main content */}
      <div className="relative text-center">
        {/* Welcome text */}
        <div
          className={`overflow-hidden transition-all duration-700 ${
            phase === "loading" ? "max-h-0 opacity-0" : "max-h-40 opacity-100"
          }`}
          style={{ transitionDelay: phase === "reveal" ? "0ms" : "0ms" }}
        >
          <p
            className="font-mono text-sm tracking-[0.4em] uppercase mb-4"
            style={{ color: "var(--color-secondary)" }}
          >
            Welcome to my
          </p>
        </div>

        {/* BIG WORD */}
        <h1
          className="font-display font-black leading-none select-none"
          style={{
            fontSize: "clamp(4rem, 15vw, 14rem)",
            color: "var(--color-third)",
            letterSpacing: "-0.04em",
          }}
        >
          Port
          <span style={{ color: "var(--color-secondary)" }}>fo</span>
          lio
        </h1>

        {/* Counter */}
        <div
          className={`transition-all duration-500 ${
            phase !== "loading" ? "opacity-0 scale-90" : "opacity-100 scale-100"
          }`}
        >
          <p
            className="font-mono text-6xl font-bold mt-4 tabular-nums"
            style={{ color: "var(--color-secondary)" }}
          >
            {count.toString().padStart(3, "0")}
          </p>
        </div>
      </div>

      {/* Bottom loader bar */}
      <div className="absolute bottom-12 left-8 right-8">
        <div
          className="h-px w-full"
          style={{ backgroundColor: "rgba(var(--color-third-rgb), 0.1)" }}
        >
          <div
            className="h-full transition-all ease-linear"
            style={{
              width: `${count}%`,
              backgroundColor: "var(--color-secondary)",
              transition: "width 0.05s linear",
            }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span
            className="font-mono text-xs"
            style={{ color: "rgba(var(--color-third-rgb), 0.3)" }}
          >
            Initializing
          </span>
          <span
            className="font-mono text-xs"
            style={{ color: "rgba(var(--color-third-rgb), 0.3)" }}
          >
            {count}%
          </span>
        </div>
      </div>
    </div>
  );
}
