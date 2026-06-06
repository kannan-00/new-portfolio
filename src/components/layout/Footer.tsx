import { PERSONAL_INFO } from "@/lib/data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="relative border-t py-12 px-6"
      style={{
        borderColor: "rgba(var(--color-secondary-rgb), 0.1)",
        backgroundColor: "var(--color-primary)",
      }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <p
          className="font-display text-2xl font-bold"
          style={{ color: "var(--color-third)" }}
        >
          {PERSONAL_INFO.firstName[0]}
          <span style={{ color: "var(--color-secondary)" }}>.</span>
        </p>

        <p
          className="font-mono text-xs tracking-widest text-center"
          style={{ color: "rgba(var(--color-third-rgb), 0.3)" }}
        >
          © {currentYear} — Crafted with precision & passion
        </p>

        <div className="flex gap-6">
          {[
            { label: "LinkedIn", href: PERSONAL_INFO.linkedin },
            { label: "Email", href: `mailto:${PERSONAL_INFO.email}` },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="animated-underline font-body text-sm transition-colors duration-300"
              style={{ color: "rgba(var(--color-third-rgb), 0.4)" }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color =
                  "var(--color-secondary)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color =
                  "rgba(var(--color-third-rgb), 0.4)")
              }
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
