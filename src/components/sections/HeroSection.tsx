"use client";
import { useEffect, useRef, useState } from "react";
import { PERSONAL_INFO } from "@/lib/data";

const ROLES = [
  "Full Stack Developer",
  "Frontend Engineer",
  "AI & Integrations Developer",
  "Clean Code Advocate",
];

export default function HeroSection() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Typewriter effect
  useEffect(() => {
    const role = ROLES[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      if (displayed.length < role.length) {
        timeout = setTimeout(
          () => setDisplayed(role.slice(0, displayed.length + 1)),
          60
        );
      } else {
        timeout = setTimeout(() => setTyping(false), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(
          () => setDisplayed(displayed.slice(0, -1)),
          35
        );
      } else {
        setRoleIdx((i) => (i + 1) % ROLES.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, roleIdx]);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: {
      x: number; y: number; vx: number; vy: number; size: number; opacity: number;
    }[] = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 1.5 + 0.5,
      opacity: Math.random() * 0.4 + 0.1,
    }));

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const styles = getComputedStyle(document.documentElement);
      const secondaryRGB = styles.getPropertyValue("--color-secondary-rgb").trim();
      
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${secondaryRGB},${p.opacity})`;
        ctx.fill();
      });

      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach((b) => {
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(${secondaryRGB},${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(animate);
    };
    animate();

    const onResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg"
    >
      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Radial glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(var(--color-secondary-rgb),0.06) 0%, transparent 70%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8 animate-fade-in"
          style={{
            borderColor: "rgba(var(--color-secondary-rgb),0.3)",
            backgroundColor: "rgba(var(--color-secondary-rgb),0.05)",
            animationDelay: "0.2s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ backgroundColor: "var(--color-secondary)" }}
          />
          <span
            className="font-mono text-xs tracking-widest uppercase"
            style={{ color: "var(--color-secondary)" }}
          >
            Available for hire
          </span>
        </div>

        {/* Name */}
        <h1
          className="font-display font-black leading-none mb-6 animate-fade-up"
          style={{
            fontSize: "clamp(3.5rem, 12vw, 11rem)",
            color: "var(--color-third)",
            letterSpacing: "-0.04em",
            animationDelay: "0.4s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          {PERSONAL_INFO.firstName}
          <br />
          <span style={{ color: "var(--color-secondary)" }}>{PERSONAL_INFO.lastName}</span>
        </h1>

        {/* Typewriter */}
        <div
          className="h-12 flex items-center justify-center gap-1 mb-10 animate-fade-up"
          style={{
            animationDelay: "0.7s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          <span
            className="font-mono text-xl md:text-2xl"
            style={{ color: "rgba(var(--color-third-rgb),0.6)" }}
          >
            {displayed}
          </span>
          <span
            className="w-0.5 h-7 animate-cursor-blink"
            style={{ backgroundColor: "var(--color-secondary)" }}
          />
        </div>

        {/* CTA Row */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
          style={{
            animationDelay: "1s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          <a
            href="#work"
            className="btn-magnetic clip-corner px-8 py-4 text-sm font-semibold tracking-widest uppercase"
            style={{
              backgroundColor: "var(--color-secondary)",
              color: "var(--color-primary)",
            }}
          >
            <span>View My Work</span>
          </a>
          <a
            href="#contact"
            className="btn-magnetic clip-corner px-8 py-4 text-sm font-semibold tracking-widest uppercase border"
            style={{
              borderColor: "rgba(var(--color-third-rgb),0.2)",
              color: "var(--color-third)",
            }}
          >
            <span>Get In Touch</span>
          </a>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-3 gap-6 max-w-sm mx-auto mt-16 animate-fade-up"
          style={{
            animationDelay: "1.2s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          {PERSONAL_INFO.stats.map((s) => (
            <div key={s.label} className="text-center">
              <p
                className="font-display font-bold text-3xl"
                style={{ color: "var(--color-secondary)" }}
              >
                {s.num}
              </p>
              <p
                className="font-mono text-xs tracking-widest uppercase mt-1"
                style={{ color: "rgba(var(--color-third-rgb),0.4)" }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span
          className="font-mono text-xs tracking-widest uppercase"
          style={{ color: "rgba(var(--color-third-rgb),0.3)" }}
        >
          Scroll
        </span>
        <div
          className="w-px h-12"
          style={{
            background:
              "linear-gradient(to bottom, var(--color-secondary), transparent)",
          }}
        />
      </div>

      {/* Corner decorations */}
      <div
        className="absolute top-24 right-8 w-px h-32 hidden md:block"
        style={{
          background:
            "linear-gradient(to bottom, var(--color-secondary), transparent)",
          opacity: 0.3,
        }}
      />
      <div
        className="absolute bottom-24 left-8 w-32 h-px hidden md:block"
        style={{
          background:
            "linear-gradient(to right, var(--color-secondary), transparent)",
          opacity: 0.3,
        }}
      />
    </section>
  );
}
