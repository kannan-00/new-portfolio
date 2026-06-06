"use client";
import { useState, useEffect, useRef } from "react";
import { PROJECTS } from "@/lib/data";
import { Project } from "@/types";

function ProjectCard({
  project,
  index,
  onViewImages,
}: {
  project: Project;
  index: number;
  onViewImages: (images: string[]) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`reveal card-hover ${index % 2 === 0 ? "" : "delay-200"} relative border clip-corner-lg overflow-hidden flex flex-col justify-between`}
      style={{
        borderColor: hovered
          ? "rgba(var(--color-secondary-rgb),0.4)"
          : "rgba(var(--color-third-rgb),0.06)",
        backgroundColor: hovered
          ? "rgba(var(--color-secondary-rgb),0.03)"
          : "rgba(var(--color-third-rgb),0.01)",
        transition:
          "border-color 0.3s ease, background-color 0.3s ease, transform 0.4s ease, box-shadow 0.4s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {project.featured && (
        <div
          className="absolute top-0 right-0 px-3 py-1 font-mono text-xs tracking-widest"
          style={{
            backgroundColor: "var(--color-secondary)",
            color: "var(--color-primary)",
          }}
        >
          Featured
        </div>
      )}

      {/* Image header if project has image */}
      {project.image && (
        <div className="relative aspect-video w-full overflow-hidden border-b" style={{ borderColor: "rgba(var(--color-third-rgb),0.06)" }}>
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-500"
            style={{
              transform: hovered ? "scale(1.05)" : "scale(1)",
            }}
          />
        </div>
      )}

      <div className="p-8 flex-1 flex flex-col justify-between">
        <div>
          {/* Top row */}
          <div className="flex items-start justify-between mb-6">
            <span
              className="font-mono text-xs tracking-widest"
              style={{ color: "rgba(var(--color-third-rgb),0.3)" }}
            >
              {project.year}
            </span>
            <a
              href={project.link || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 border flex items-center justify-center transition-all duration-300"
              style={{
                borderColor: hovered
                  ? "var(--color-secondary)"
                  : "rgba(var(--color-third-rgb),0.1)",
                transform: hovered ? "rotate(45deg)" : "rotate(0deg)",
              }}
            >
              <span
                style={{
                  color: hovered ? "var(--color-secondary)" : "rgba(var(--color-third-rgb),0.3)",
                }}
              >
                ↗
              </span>
            </a>
          </div>

          {/* Title */}
          <h3
            className="font-display font-bold text-2xl mb-3 transition-colors duration-300"
            style={{
              color: hovered ? "var(--color-secondary)" : "var(--color-third)",
            }}
          >
            {project.link ? (
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                {project.title}
              </a>
            ) : (
              project.title
            )}
          </h3>

          {/* Description */}
          <p
            className="font-body text-sm leading-relaxed mb-6"
            style={{ color: "rgba(var(--color-third-rgb),0.55)" }}
          >
            {project.description}
          </p>
        </div>

        <div>
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 font-mono text-xs rounded-full border"
                style={{
                  borderColor: "rgba(var(--color-secondary-rgb),0.2)",
                  color: "rgba(var(--color-secondary-rgb),0.7)",
                  backgroundColor: "rgba(var(--color-secondary-rgb),0.04)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* View Screenshots Button */}
          {project.images && project.images.length > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewImages(project.images!);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 font-mono text-xs border tracking-wider uppercase transition-all duration-300 clip-corner cursor-pointer"
              style={{
                borderColor: hovered ? "var(--color-secondary)" : "rgba(var(--color-third-rgb),0.15)",
                color: hovered ? "var(--color-secondary)" : "rgba(var(--color-third-rgb),0.6)",
                backgroundColor: hovered ? "rgba(var(--color-secondary-rgb),0.05)" : "transparent",
              }}
            >
              <span>View screenshots ({project.images.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* Hover line */}
      <div
        className="absolute bottom-0 left-0 h-0.5 transition-all duration-500"
        style={{
          width: hovered ? "100%" : "0%",
          backgroundColor: "var(--color-secondary)",
        }}
      />
    </div>
  );
}

export default function WorkSection() {
  const [activeImages, setActiveImages] = useState<string[] | null>(null);
  const [imgIdx, setImgIdx] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (direction: "left" | "right") => {
    if (!sliderRef.current) return;
    const container = sliderRef.current;
    const scrollAmount = container.clientWidth * 0.8;
    const targetScroll =
      container.scrollLeft + (direction === "left" ? -scrollAmount : scrollAmount);
    container.scrollTo({
      left: targetScroll,
      behavior: "smooth",
    });
  };

  const openModal = (images: string[]) => {
    setActiveImages(images);
    setImgIdx(0);
  };

  const closeModal = () => {
    setActiveImages(null);
  };

  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeImages) return;
    setImgIdx((prev) => (prev + 1) % activeImages.length);
  };

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeImages) return;
    setImgIdx((prev) => (prev - 1 + activeImages.length) % activeImages.length);
  };

  useEffect(() => {
    if (!activeImages) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") setImgIdx((prev) => (prev + 1) % activeImages.length);
      if (e.key === "ArrowLeft") setImgIdx((prev) => (prev - 1 + activeImages.length) % activeImages.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImages]);

  return (
    <section id="work" className="relative py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="reveal flex items-center gap-4 mb-16">
          <span
            className="font-mono text-xs tracking-[0.4em] uppercase"
            style={{ color: "var(--color-secondary)" }}
          >
            03 / Personal Projects
          </span>
          <div
            className="h-px flex-1 max-w-xs"
            style={{ backgroundColor: "rgba(var(--color-secondary-rgb),0.2)" }}
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <h2
              className="reveal font-display font-black leading-tight"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                color: "var(--color-third)",
                letterSpacing: "-0.03em",
              }}
            >
              Personal
              <br />
              <span style={{ color: "var(--color-secondary)" }}>Projects</span>
            </h2>
            <p
              className="reveal delay-300 font-body text-base max-w-sm mt-4"
              style={{ color: "rgba(var(--color-third-rgb),0.45)" }}
            >
              A collection of projects that showcase my range — from developer
              tools to consumer products.
            </p>
          </div>

          {/* Controls */}
          <div className="reveal delay-400 flex gap-4 shrink-0">
            <button
              onClick={() => slide("left")}
              className="w-14 h-14 flex items-center justify-center border rounded-full transition-all duration-300 font-mono text-xl cursor-pointer"
              style={{
                borderColor: "rgba(var(--color-secondary-rgb),0.3)",
                color: "var(--color-secondary)",
                backgroundColor: "rgba(var(--color-secondary-rgb),0.02)",
              }}
            >
              ←
            </button>
            <button
              onClick={() => slide("right")}
              className="w-14 h-14 flex items-center justify-center border rounded-full transition-all duration-300 font-mono text-xl cursor-pointer"
              style={{
                borderColor: "rgba(var(--color-secondary-rgb),0.3)",
                color: "var(--color-secondary)",
                backgroundColor: "rgba(var(--color-secondary-rgb),0.02)",
              }}
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={sliderRef}
          className="flex overflow-x-auto gap-6 scroll-smooth pb-8 snap-x snap-mandatory no-scrollbar"
        >
          {PROJECTS.map((project, i) => (
            <div
              key={project.id}
              className="min-w-[280px] sm:min-w-[360px] md:min-w-[420px] max-w-[450px] snap-start shrink-0 flex"
            >
              <ProjectCard
                project={project}
                index={i}
                onViewImages={openModal}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Screenshot Modal Viewer */}
      {activeImages && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fade-in cursor-pointer"
          onClick={closeModal}
        >
          {/* Close button */}
          <button
            className="absolute top-6 right-6 w-12 h-12 flex items-center justify-center border border-white/20 rounded-full text-white/70 hover:text-white hover:border-white transition-all duration-300 font-mono text-xl z-50 cursor-pointer"
            onClick={closeModal}
          >
            ✕
          </button>

          {/* Prev button */}
          <button
            className="absolute left-6 w-12 h-12 flex items-center justify-center border border-white/20 rounded-full text-white/70 hover:text-white hover:border-white transition-all duration-300 font-mono text-xl z-50 cursor-pointer"
            onClick={prevImg}
          >
            ←
          </button>

          {/* Image Container */}
          <div
            className="relative max-w-4xl max-h-[85vh] w-full flex flex-col items-center justify-center cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImages[imgIdx]}
              alt={`Project Screenshot ${imgIdx + 1}`}
              className="max-w-full max-h-[75vh] object-contain border border-white/10 rounded-lg shadow-2xl"
            />

            {/* Indicators */}
            <div className="mt-4 flex flex-col items-center gap-2">
              <span className="font-mono text-xs tracking-widest text-white/50">
                {imgIdx + 1} / {activeImages.length}
              </span>
              <div className="flex gap-2">
                {activeImages.map((_, i) => (
                  <button
                    key={i}
                    className="w-2 h-2 rounded-full transition-all duration-300 cursor-pointer"
                    style={{
                      backgroundColor:
                        imgIdx === i
                          ? "var(--color-secondary)"
                          : "rgba(255,255,255,0.2)",
                      transform: imgIdx === i ? "scale(1.2)" : "scale(1)",
                    }}
                    onClick={() => setImgIdx(i)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Next button */}
          <button
            className="absolute right-6 w-12 h-12 flex items-center justify-center border border-white/20 rounded-full text-white/70 hover:text-white hover:border-white transition-all duration-300 font-mono text-xl z-50 cursor-pointer"
            onClick={nextImg}
          >
            →
          </button>
        </div>
      )}
    </section>
  );
}
