"use client";

import { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Expense Tracker",
    description:
      "A personal daily expense tracker that runs entirely in the browser — no login, no installation. Log your spending, categorize it, and see where your money goes.",
    tags: ["HTML", "JavaScript", "Finance"],
    category: "Utility",
    github: "https://github.com/imanabsarmah/expense-tracker",
    live: "https://imanabsarmah.github.io/expense-tracker/",
    hasLive: true,
    icon: "₹",
    accent: "#4ade80",
  },
  {
    id: 2,
    title: "Hunter vs Blocker",
    description:
      "A classic two-player browser game. One hunts, one blocks — real-time local multiplayer built entirely in vanilla HTML and JavaScript.",
    tags: ["HTML", "JavaScript", "Game"],
    category: "Game",
    github: "https://github.com/imanabsarmah/hunter-vs-blocker",
    live: null,
    hasLive: false,
    icon: "🎮",
    accent: "#f97316",
  },
  {
    id: 3,
    title: "Mark Statement Generator",
    description:
      "Browser-based tool to generate individual student mark statements from a class Excel result sheet. No installation or login required — works entirely offline.",
    tags: ["HTML", "JavaScript", "Education", "Excel"],
    category: "Education",
    github: "https://github.com/imanabsarmah/mark-statement-generator",
    live: null,
    hasLive: false,
    icon: "📋",
    accent: "#60a5fa",
  },
  {
    id: 4,
    title: "Assamese Calendar 2026",
    description:
      "Official GAD Assam holiday list with all 35 gazetted holidays, 39 restricted holidays, Bihu dates, Assamese tithi, and seasonal info — fully offline in the browser.",
    tags: ["HTML", "JavaScript", "Assamese", "Calendar"],
    category: "Culture",
    github: "https://github.com/imanabsarmah/assamese-calendar-2026",
    live: null,
    hasLive: false,
    icon: "📅",
    accent: "#e879f9",
  },
];

export default function ProjectsSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section
      id="projects"
      style={{
        padding: "6rem 1.5rem",
        maxWidth: "1100px",
        margin: "0 auto",
        fontFamily: "'DM Mono', 'Courier New', monospace",
      }}
    >
      {/* Section header */}
      <div style={{ marginBottom: "3.5rem" }}>
        <p
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.25em",
            color: "#6b7280",
            textTransform: "uppercase",
            marginBottom: "0.75rem",
          }}
        >
          — Selected Work
        </p>
        <h2
          style={{
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 700,
            color: "#f9fafb",
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            fontFamily: "'DM Serif Display', Georgia, serif",
          }}
        >
          Projects
        </h2>
      </div>

      {/* Project grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "1.25rem",
        }}
      >
        {projects.map((project) => (
          <div
            key={project.id}
            onMouseEnter={() => setHovered(project.id)}
            onMouseLeave={() => setHovered(null)}
            style={{
              position: "relative",
              background:
                hovered === project.id
                  ? "rgba(255,255,255,0.04)"
                  : "rgba(255,255,255,0.025)",
              border: `1px solid ${
                hovered === project.id
                  ? project.accent + "55"
                  : "rgba(255,255,255,0.08)"
              }`,
              borderRadius: "12px",
              padding: "1.75rem",
              cursor: "default",
              transition: "all 0.25s ease",
              boxShadow:
                hovered === project.id
                  ? `0 0 40px ${project.accent}18, 0 8px 32px rgba(0,0,0,0.4)`
                  : "none",
              display: "flex",
              flexDirection: "column",
              gap: "1rem",
            }}
          >
            {/* Top row: icon + category */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "10px",
                  background: project.accent + "18",
                  border: `1px solid ${project.accent}33`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.25rem",
                  transition: "all 0.25s ease",
                  boxShadow:
                    hovered === project.id
                      ? `0 0 16px ${project.accent}44`
                      : "none",
                }}
              >
                {project.icon}
              </div>
              <span
                style={{
                  fontSize: "0.65rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: project.accent,
                  background: project.accent + "15",
                  border: `1px solid ${project.accent}30`,
                  padding: "3px 10px",
                  borderRadius: "100px",
                }}
              >
                {project.category}
              </span>
            </div>

            {/* Title */}
            <h3
              style={{
                fontSize: "1.15rem",
                fontWeight: 700,
                color: "#f9fafb",
                letterSpacing: "-0.02em",
                fontFamily: "'DM Serif Display', Georgia, serif",
                margin: 0,
              }}
            >
              {project.title}
            </h3>

            {/* Description */}
            <p
              style={{
                fontSize: "0.85rem",
                color: "#9ca3af",
                lineHeight: 1.6,
                margin: 0,
                flex: 1,
              }}
            >
              {project.description}
            </p>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontSize: "0.65rem",
                    color: "#6b7280",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "4px",
                    padding: "2px 8px",
                    letterSpacing: "0.05em",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Links */}
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                paddingTop: "0.25rem",
                borderTop: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.75rem",
                  color: hovered === project.id ? "#e5e7eb" : "#6b7280",
                  textDecoration: "none",
                  transition: "color 0.2s ease",
                  letterSpacing: "0.05em",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                GitHub
              </a>
              {project.hasLive && project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "0.75rem",
                    color: project.accent,
                    textDecoration: "none",
                    transition: "opacity 0.2s ease",
                    letterSpacing: "0.05em",
                  }}
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div style={{ marginTop: "2.5rem", textAlign: "center" }}>
        <a
          href="https://github.com/imanabsarmah"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.8rem",
            color: "#6b7280",
            textDecoration: "none",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            borderBottom: "1px solid rgba(255,255,255,0.1)",
            paddingBottom: "2px",
            transition: "color 0.2s ease",
          }}
        >
          View all on GitHub →
        </a>
      </div>
    </section>
  );
}
