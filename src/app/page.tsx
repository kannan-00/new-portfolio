"use client";
import { useState, useEffect } from "react";
import IntroAnimation from "@/components/ui/IntroAnimation";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollProgress from "@/components/ui/ScrollProgress";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import WorkSection from "@/components/sections/WorkSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ContactSection from "@/components/sections/ContactSection";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Home() {
  const [introComplete, setIntroComplete] = useState(false);
  useScrollReveal();

  // Re-run scroll reveal after intro completes
  useEffect(() => {
    if (introComplete) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add("visible");
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
      );
      document
        .querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale")
        .forEach((el) => observer.observe(el));
      return () => observer.disconnect();
    }
  }, [introComplete]);

  return (
    <>
      {/* Intro splash */}
      {!introComplete && (
        <IntroAnimation onComplete={() => setIntroComplete(true)} />
      )}

      {/* Custom cursor */}
      <CustomCursor />

      {/* Scroll progress bar */}
      <ScrollProgress />

      <div
        className="noise-overlay"
        style={{
          opacity: introComplete ? 1 : 0,
          transition: "opacity 0.5s ease",
        }}
      >
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <WorkSection />
          <ExperienceSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
}
