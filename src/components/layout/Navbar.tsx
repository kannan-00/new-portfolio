"use client";
import { useEffect, useState } from "react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/lib/data";
import ThemeToggle from "../ui/ThemeToggle";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll("section[id]").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          backdropFilter: scrolled ? "blur(20px)" : "none",
          backgroundColor: scrolled
            ? "var(--color-nav-bg)"
            : "transparent",
          borderBottom: scrolled
            ? "1px solid rgba(var(--color-secondary-rgb), 0.1)"
            : "1px solid transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="font-display font-bold text-2xl"
            style={{ color: "var(--color-third)" }}
          >
            {PERSONAL_INFO.firstName[0]}
            <span style={{ color: "var(--color-secondary)" }}>.</span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="animated-underline font-body text-sm tracking-wider uppercase transition-colors duration-300"
                    style={{
                      color: isActive
                        ? "var(--color-secondary)"
                        : "var(--color-third)",
                      opacity: isActive ? 1 : 0.6,
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* CTA button */}
          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <a
              href="#contact"
              className="btn-magnetic clip-corner px-5 py-2 text-sm font-semibold tracking-wider border"
              style={{
                borderColor: "var(--color-secondary)",
                color: "var(--color-secondary)",
              }}
            >
              <span>Hire Me</span>
            </a>
          </div>

          {/* Mobile Right */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            {/* Hamburger */}
            <button
              className="flex flex-col gap-1.5 p-2"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <span
                className="block w-6 h-px transition-all duration-300"
                style={{
                  backgroundColor: "var(--color-secondary)",
                  transform: menuOpen ? "rotate(45deg) translateY(4px)" : "none",
                }}
              />
              <span
                className="block w-4 h-px transition-all duration-300"
                style={{
                  backgroundColor: "var(--color-secondary)",
                  opacity: menuOpen ? 0 : 1,
                }}
              />
              <span
                className="block w-6 h-px transition-all duration-300"
                style={{
                  backgroundColor: "var(--color-secondary)",
                  transform: menuOpen ? "rotate(-45deg) translateY(-4px)" : "none",
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className="fixed inset-0 z-40 flex flex-col items-center justify-center md:hidden transition-all duration-500"
        style={{
          backgroundColor: "var(--color-primary)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transform: menuOpen ? "translateY(0)" : "translateY(-20px)",
        }}
      >
        <ul className="flex flex-col items-center gap-10">
          {NAV_ITEMS.map((item, i) => (
            <li
              key={item.label}
              style={{
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                opacity: menuOpen ? 1 : 0,
                transitionDelay: `${i * 80}ms`,
                transition: "all 0.5s ease",
              }}
            >
              <a
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-display text-4xl font-bold"
                style={{ color: "var(--color-third)" }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
