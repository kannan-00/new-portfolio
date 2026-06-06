import { PERSONAL_INFO } from "@/lib/data";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-32 px-6 overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute -right-40 top-20 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{ backgroundColor: "rgba(var(--color-secondary-rgb),0.04)" }}
      />

      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <div className="reveal flex items-center gap-4 mb-16">
          <span
            className="font-mono text-xs tracking-[0.4em] uppercase"
            style={{ color: "var(--color-secondary)" }}
          >
            01 / About
          </span>
          <div
            className="h-px flex-1 max-w-xs"
            style={{ backgroundColor: "rgba(var(--color-secondary-rgb),0.2)" }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <h2
              className="reveal font-display font-black leading-tight mb-8"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 5rem)",
                color: "var(--color-third)",
                letterSpacing: "-0.03em",
              }}
            >
              I build things
              <br />
              that{" "}
              <em style={{ color: "var(--color-secondary)" }}>matter.</em>
            </h2>

            <p
              className="reveal delay-200 font-body text-lg leading-relaxed mb-6"
              style={{ color: "rgba(var(--color-third-rgb),0.65)" }}
            >
              I am a Full Stack Developer with nearly 2 years of professional experience in building modern web applications. My journey in software engineering began during my first year of college, fueling a deep passion for clean code, elegant interfaces, and modern web architectures.
            </p>

            <p
              className="reveal delay-300 font-body text-lg leading-relaxed mb-10"
              style={{ color: "rgba(var(--color-third-rgb),0.65)" }}
            >
              Over time, I expanded my expertise into modern frontend and backend technologies, gaining hands-on experience developing scalable applications, reliable APIs, and AI-powered solutions like interactive PDF document analysis systems.
            </p>

            {/* Values pills */}
            <div className="reveal delay-400 flex flex-wrap gap-3">
              {["Clean Code", "AI Integration", "API Development", "User First", "Performance"].map(
                (v) => (
                  <span
                    key={v}
                    className="clip-corner px-4 py-1.5 font-mono text-xs tracking-wider border"
                    style={{
                      borderColor: "rgba(var(--color-secondary-rgb),0.3)",
                      color: "var(--color-secondary)",
                    }}
                  >
                    {v}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Right: Visual card */}
          <div className="reveal-right relative">
            {/* Main card */}
            <div
              className="relative clip-corner-lg p-8 border"
              style={{
                borderColor: "rgba(var(--color-secondary-rgb),0.2)",
                backgroundColor: "rgba(var(--color-third-rgb),0.02)",
              }}
            >
              {/* Avatar placeholder */}
              <div
                className="w-full aspect-square max-w-xs mx-auto flex items-center justify-center border mb-6 clip-corner relative overflow-hidden"
                style={{
                  borderColor: "rgba(var(--color-secondary-rgb),0.2)",
                  backgroundColor: "rgba(var(--color-secondary-rgb),0.04)",
                }}
              >
                <img
                  src="/kannan.png"
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover"
                />

                {/* Floating corner badge */}
                <div
                  className="absolute top-3 right-3 px-2 py-1 text-xs font-mono"
                  style={{
                    backgroundColor: "var(--color-secondary)",
                    color: "var(--color-primary)",
                  }}
                >
                  {PERSONAL_INFO.initials}
                </div>
              </div>

              {/* Info rows */}
              <div className="space-y-3">
                {[
                  { label: "Location", value: PERSONAL_INFO.location },
                  { label: "Specialty", value: PERSONAL_INFO.specialty },
                  { label: "Status", value: PERSONAL_INFO.status },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex justify-between items-center py-2 border-b"
                    style={{ borderColor: "rgba(var(--color-third-rgb),0.06)" }}
                  >
                    <span
                      className="font-mono text-xs tracking-wider uppercase"
                      style={{ color: "rgba(var(--color-third-rgb),0.35)" }}
                    >
                      {row.label}
                    </span>
                    <span
                      className="font-body text-sm"
                      style={{ color: "var(--color-third)" }}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating decoration */}
            <div
              className="absolute -top-4 -right-4 w-20 h-20 clip-corner animate-spin-slow"
              style={{
                border: "1px solid rgba(var(--color-secondary-rgb),0.15)",
              }}
            />
            <div
              className="absolute -bottom-4 -left-4 w-12 h-12 clip-corner"
              style={{
                backgroundColor: "rgba(var(--color-secondary-rgb),0.08)",
                border: "1px solid rgba(var(--color-secondary-rgb),0.2)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
