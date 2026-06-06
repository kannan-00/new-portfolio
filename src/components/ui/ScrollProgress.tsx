"use client";
import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const totalH =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress((window.scrollY / totalH) * 100);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="fixed top-0 left-0 z-[9999] h-0.5 transition-all duration-100"
      style={{
        width: `${progress}%`,
        background:
          "linear-gradient(90deg, var(--color-secondary), rgba(var(--color-secondary-rgb),0.4))",
      }}
    />
  );
}
