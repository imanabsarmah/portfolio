"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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
    glyph: "₹",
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
    glyph: "H/B",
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
    glyph: "A+",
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
    glyph: "২০২৬",
  },
];

export default function ProjectsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12">
        {/* Section header */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
          <div>
            <p className="font-mono text-xs font-semibold tracking-[0.3em] text-vermilion-deep uppercase">
              02 — Selected work
            </p>
            <h2
              id="projects-heading"
              className="mt-3 text-5xl font-black tracking-tight uppercase sm:text-6xl lg:text-7xl"
            >
              Small tools,{" "}
              <span className="font-serif font-semibold normal-case italic text-vermilion">
                real use.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-ink/75">
            Browser-based utilities and experiments — built to solve an actual
            problem, open on GitHub, and usable without signing up for
            anything.
          </p>
        </div>

        {/* Project grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (index % 2) * 0.08 }}
              className="group relative flex flex-col border-2 border-ink bg-cream p-6 shadow-[6px_6px_0_0_var(--color-ink)] transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[10px_10px_0_0_var(--color-vermilion)] sm:p-8"
            >
              {/* Oversized index + glyph watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-5 font-serif text-7xl font-black text-ink/[0.07] italic select-none"
              >
                {String(project.id).padStart(2, "0")}
              </span>

              <div className="relative flex items-start justify-between gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-14 min-w-14 items-center justify-center border-2 border-ink bg-gold px-2 font-serif text-xl font-black text-ink"
                >
                  {project.glyph}
                </span>
                <span className="border border-ink/40 px-3 py-1 font-mono text-[0.65rem] font-semibold tracking-[0.2em] uppercase">
                  {project.category}
                </span>
              </div>

              <h3 className="relative mt-6 font-serif text-3xl font-bold tracking-tight">
                {project.title}
              </h3>
              <p className="relative mt-3 flex-1 leading-relaxed text-ink/75">
                {project.description}
              </p>

              <ul
                aria-label={`Technologies used in ${project.title}`}
                className="relative mt-6 flex flex-wrap gap-2"
              >
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="bg-ink px-2.5 py-1 font-mono text-[0.65rem] font-medium tracking-wider text-cream uppercase"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="relative mt-7 flex flex-wrap gap-x-7 gap-y-3 border-t-2 border-ink/15 pt-5">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub (opens in a new tab)`}
                  className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold tracking-wide uppercase underline decoration-vermilion decoration-2 underline-offset-4 transition-colors hover:text-vermilion-deep"
                >
                  GitHub
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demo (opens in a new tab)`}
                    className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold tracking-wide text-vermilion-deep uppercase underline decoration-gold decoration-2 underline-offset-4 transition-colors hover:text-ink"
                  >
                    Live demo
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-10">
          <a
            href="https://github.com/imanabsarmah"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-[0.15em] uppercase underline decoration-vermilion decoration-2 underline-offset-6 transition-colors hover:text-vermilion-deep"
          >
            View all on GitHub
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </p>
      </div>
    </section>
  );
}
