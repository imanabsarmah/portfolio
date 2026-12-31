"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE, MaskedLine } from "./motion";

const projects = [
  {
    id: 1,
    title: "ADRE 3.0 Prep",
    description:
      "Free exam-prep hub for Assam's Grade III & IV direct recruitment — 237 MCQs with explanations, timed mock tests, flashcards, complete syllabus and strategy. No sign-up, works on any phone.",
    tags: ["HTML", "JavaScript", "EdTech", "Mock Tests"],
    category: "Education",
    github: "https://github.com/imanabsarmah/adre3.0",
    live: "https://imanabsarmah.github.io/adre3.0/",
    glyph: "3.0",
  },
  {
    id: 2,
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
    id: 3,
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
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex items-center gap-3 font-mono text-xs font-semibold tracking-[0.3em] text-vermilion-deep uppercase"
            >
              02 — Selected work
              <motion.span
                aria-hidden="true"
                initial={reduceMotion ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
                className="hidden h-0.5 w-14 origin-left bg-vermilion min-[480px]:block sm:w-24"
              />
            </motion.p>
            <h2
              id="projects-heading"
              className="mt-3 text-[clamp(2.35rem,10.5vw,3rem)] leading-[1.02] font-black tracking-tight uppercase sm:text-6xl lg:text-7xl"
            >
              <MaskedLine>
                Small tools,{" "}
                <span className="font-serif font-semibold normal-case italic text-vermilion">
                  real use.
                </span>
              </MaskedLine>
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
              initial={reduceMotion ? false : { opacity: 0, y: 44, rotate: index % 2 ? 1 : -1 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.75, delay: (index % 2) * 0.1, ease: EASE }}
              className="group relative flex flex-col overflow-hidden border-2 border-ink bg-cream p-6 shadow-[6px_6px_0_0_var(--color-ink)] transition-all duration-300 hover:-translate-x-0.5 hover:-translate-y-1.5 hover:shadow-[11px_11px_0_0_var(--color-vermilion)] active:translate-y-0 sm:p-8"
            >
              {/* Oversized index + glyph watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-5 font-serif text-7xl font-black text-ink/[0.07] italic transition-all duration-500 select-none group-hover:-translate-y-1.5 group-hover:text-vermilion/15"
              >
                {String(project.id).padStart(2, "0")}
              </span>

              <div className="relative flex items-start justify-between gap-4">
                <span
                  aria-hidden="true"
                  className="flex h-14 min-w-14 items-center justify-center border-2 border-ink bg-gold px-2 font-serif text-xl font-black text-ink transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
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
                    className="bg-ink px-2.5 py-1 font-mono text-[0.65rem] font-medium tracking-wider text-cream uppercase transition-transform duration-300 hover:-translate-y-0.5"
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
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
            className="group inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-[0.15em] uppercase underline decoration-vermilion decoration-2 underline-offset-6 transition-all hover:-translate-y-0.5 hover:text-vermilion-deep"
          >
            View all on GitHub
            <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </p>
      </div>
    </section>
  );
}
