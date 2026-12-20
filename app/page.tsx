"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Asterisk,
  BookOpen,
  Clapperboard,
  Download,
  GraduationCap,
  Leaf,
  Mail,
  MapPin,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  Radio,
  Wrench,
} from "lucide-react";
import ProjectsSection from "./components/ProjectsSection";

const EMAIL = "imanabjyoti@gmail.com";
const WHATSAPP = "https://wa.me/918723088121";

const socials = [
  { label: "GitHub", href: "https://github.com/imanabsarmah" },
  { label: "Instagram", href: "https://instagram.com/manabsarmah" },
  { label: "LinkedIn", href: "https://linkedin.com/in/imanabsarmah" },
];

const worlds = [
  {
    index: "01",
    icon: GraduationCap,
    kicker: "Kaziranga English Academy · Guwahati",
    title: "Systems that run a school",
    body: "Examination In-Charge and IT & Communication Coordinator at a fully residential CBSE school — examination systems, digital notices, scheduling workflows and institutional communication that hundreds of students, teachers and parents rely on every day.",
    tags: ["Examinations", "Administration", "Communication"],
    theme: "bg-ink text-cream",
    accent: "text-gold",
    chip: "border-cream/40 text-cream/85",
    href: null as string | null,
    hrefLabel: null as string | null,
  },
  {
    index: "02",
    icon: Radio,
    kicker: "RENSIKANE · rensikane.com",
    title: "Where the Northeast gathers",
    body: "Building a digital home for Northeast Indian pop culture — regional entertainment news, music, films, festivals and artists, covered from inside the region rather than about it from outside.",
    tags: ["Pop culture", "Editorial", "Community"],
    theme: "bg-vermilion text-cream",
    accent: "text-cream",
    chip: "border-cream/50 text-cream",
    href: "https://rensikane.com",
    hrefLabel: "Visit RENSIKANE",
  },
  {
    index: "03",
    icon: BookOpen,
    kicker: "Author · The Dashavatara",
    title: "Ten avatars, one long story",
    body: "Author of “The Dashavatara – The Complete Guide to Vishnu’s Ten Avatars: History, Mythology, Philosophy, and Cultural Legacy” — a guide to the history, mythology, philosophy and cultural legacy of Vishnu’s ten avatars.",
    tags: ["Mythology", "Philosophy", "Cultural history"],
    theme: "bg-cream-deep text-ink",
    accent: "text-vermilion-deep",
    chip: "border-ink/40 text-ink/80",
    href: null,
    hrefLabel: null,
  },
  {
    index: "04",
    icon: Leaf,
    kicker: "IGNOU · MSc Climate Change",
    title: "Physics, then the planet",
    body: "A BSc in Physics, now pursuing an MSc in Climate Change through IGNOU — studying the science of a changing climate from a river valley that feels it first, on the banks of the Brahmaputra.",
    tags: ["Climate science", "Physics", "Assam"],
    theme: "bg-cream text-ink",
    accent: "text-vermilion-deep",
    chip: "border-ink/40 text-ink/80",
    href: null,
    hrefLabel: null,
  },
];

const gallery = [
  { src: "/gallery/markham-valley.svg", place: "Markham Valley", note: "Places that make you feel small, in the best way", href: "https://www.instagram.com/p/Dbv_bAWE3H-/", tall: false },
  { src: "/gallery/deepor-beel.svg", place: "Deepor Beel", note: "The weekend road home, and its sunsets", href: "https://www.instagram.com/p/DYG5uVsADhy/", tall: true },
  { src: "/gallery/kaziranga.svg", place: "Kaziranga", note: "Unmatched, every single time", href: "https://www.instagram.com/p/DXhnOuBgbQa/", tall: false },
  { src: "/gallery/aizawl.svg", place: "Aizawl, Mizoram", note: "A calm hill city to start the year", href: "https://www.instagram.com/p/DS-RxYSDwkJ/", tall: false },
  { src: "/gallery/concert-guwahati.svg", place: "Guwahati, live", note: "Rock music, full circle — from downloads to front row", href: "https://www.instagram.com/p/Df4DdxHgPyk/", tall: true },
  { src: "/gallery/haflong.svg", place: "Dima Hasao", note: "Haflong, Tumjang and the hills in between", href: "https://www.instagram.com/p/DRR9MRcD0XB/", tall: false },
  { src: "/gallery/jaipur.svg", place: "Jaipur", note: "The Pink City, magnificent as promised", href: "https://www.instagram.com/p/DRCwzCaj5c2/", tall: false },
  { src: "/gallery/amritsar.svg", place: "Amritsar", note: "Golden Temple mornings, Wagah evenings", href: "https://www.instagram.com/p/DRFRDtCj_gw/", tall: false },
];

const services = [
  {
    icon: Clapperboard,
    title: "AI Media Studio",
    category: "Creative services",
    body: "Professional AI-powered image enhancement, cinematic editing, restoration, and social-media-ready content production.",
  },
  {
    icon: GraduationCap,
    title: "Educational Workflow Systems",
    category: "Administration",
    body: "Digital notices, examination systems, scheduling workflows, and institutional communication management.",
  },
  {
    icon: Wrench,
    title: "Technical Support & Troubleshooting",
    category: "IT support",
    body: "Software troubleshooting, device setup, workflow optimization, and technical assistance solutions.",
  },
  {
    icon: Palette,
    title: "Modern Web & Branding",
    category: "Design",
    body: "Premium portfolio websites, posters, banners, resume systems, and digital identity design.",
  },
];

const skillGroups = [
  {
    heading: "Create",
    icon: Palette,
    skills: [
      "AI Media Editing",
      "Video Editing",
      "Professional Resume Design",
      "React & Frontend",
    ],
  },
  {
    heading: "Systems",
    icon: MonitorSmartphone,
    skills: [
      "Educational Systems",
      "School Administration",
      "Automation Workflows",
      "Web Research",
    ],
  },
  {
    heading: "Support",
    icon: Wrench,
    skills: ["Technical Assistance", "Software Troubleshooting"],
  },
];

const tickerItems = [
  "Education systems",
  "Design",
  "RENSIKANE",
  "The Dashavatara",
  "Climate studies",
  "Guwahati · Assam",
  "AI media",
  "Automation",
];

function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  number,
  label,
  children,
  id,
  dark = false,
}: {
  number: string;
  label: string;
  children: React.ReactNode;
  id: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-12 md:mb-16">
      <p
        className={`font-mono text-xs font-semibold tracking-[0.3em] uppercase ${
          dark ? "text-gold" : "text-vermilion-deep"
        }`}
      >
        {number} — {label}
      </p>
      <h2
        id={id}
        className="mt-3 text-5xl font-black tracking-tight uppercase sm:text-6xl lg:text-7xl"
      >
        {children}
      </h2>
    </div>
  );
}

export default function Portfolio() {
  const reduceMotion = useReducedMotion();
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-cream text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>

      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 lg:px-12">
          <a href="#top" className="leading-none">
            <span className="block text-base font-black tracking-tight uppercase sm:text-lg">
              Manabjyoti Sarmah
            </span>
            <span className="mt-1 block font-mono text-[0.62rem] tracking-[0.25em] text-ink/65 uppercase">
              Guwahati · Assam · 26.14° N, 91.73° E
            </span>
          </a>
          <nav aria-label="Primary" className="flex items-center gap-5 sm:gap-8">
            <ul className="hidden items-center gap-7 font-mono text-[0.8rem] font-semibold tracking-[0.15em] uppercase md:flex">
              <li>
                <a href="#worlds" className="transition-colors hover:text-vermilion-deep">
                  Worlds
                </a>
              </li>
              <li>
                <a href="#projects" className="transition-colors hover:text-vermilion-deep">
                  Projects
                </a>
              </li>
              <li>
                <a href="#services" className="transition-colors hover:text-vermilion-deep">
                  Services
                </a>
              </li>
            </ul>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 border-2 border-ink bg-ink px-4 py-2 font-mono text-[0.8rem] font-semibold tracking-[0.15em] text-cream uppercase shadow-[4px_4px_0_0_var(--color-vermilion)] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-vermilion)]"
            >
              Contact
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section id="top" aria-labelledby="hero-heading" className="paper overflow-hidden">
          <div className="mx-auto max-w-7xl px-5 pt-12 pb-16 sm:px-8 md:pt-16 lg:px-12 lg:pb-24">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <p className="inline-flex items-center gap-2.5 border-2 border-ink bg-cream px-3.5 py-1.5 font-mono text-xs font-semibold tracking-[0.15em] uppercase">
                <span aria-hidden="true" className="pulse-dot h-2.5 w-2.5 rounded-full bg-vermilion" />
                Available for freelance work
              </p>
              <p className="font-mono text-xs tracking-[0.25em] text-ink/65 uppercase">
                Examination systems · Design · Stories from the Northeast
              </p>
            </motion.div>

            <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1.55fr_1fr] lg:gap-10">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                <h1
                  id="hero-heading"
                  className="text-[13.2vw] leading-[0.88] font-black tracking-[-0.02em] uppercase sm:text-[11vw] lg:text-[7.6rem] xl:text-[8.6rem]"
                >
                  Manab
                  <span className="text-vermilion">jyoti</span>
                  <span className="text-outline block">Sarmah</span>
                </h1>
                <p className="mt-6 font-serif text-2xl font-semibold italic sm:text-3xl">
                  Systems that run a school.{" "}
                  <span className="text-vermilion-deep">Stories that carry a region.</span>
                </p>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/80">
                  Examination In-Charge, IT &amp; Communication Coordinator,
                  designer, editor, and digital solutions creator — focused on
                  modern education systems, automation, branding, and
                  AI-powered media, from Guwahati on the Brahmaputra.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <a
                    href={WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-ink bg-vermilion px-6 py-3.5 font-mono text-sm font-semibold tracking-[0.12em] text-cream uppercase shadow-[6px_6px_0_0_var(--color-ink)] transition-all hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_var(--color-ink)]"
                  >
                    <MessageCircle aria-hidden="true" className="h-5 w-5" />
                    Start a conversation
                  </a>
                  <a
                    href="/resume.pdf"
                    download
                    className="inline-flex items-center gap-2 border-2 border-ink bg-cream px-6 py-3.5 font-mono text-sm font-semibold tracking-[0.12em] uppercase shadow-[6px_6px_0_0_var(--color-gold)] transition-all hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_var(--color-gold)]"
                  >
                    <Download aria-hidden="true" className="h-5 w-5" />
                    Download résumé
                  </a>
                </div>

                <ul aria-label="Social profiles" className="mt-9 flex flex-wrap gap-x-7 gap-y-2">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${social.label} (opens in a new tab)`}
                        className="inline-flex items-center gap-1 font-mono text-sm font-semibold tracking-[0.15em] uppercase underline decoration-vermilion decoration-2 underline-offset-5 transition-colors hover:text-vermilion-deep"
                      >
                        {social.label}
                        <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Editorial portrait */}
              <motion.figure
                initial={reduceMotion ? false : { opacity: 0, y: 36, rotate: 2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.75, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto w-full max-w-md lg:mt-4"
              >
                <div
                  aria-hidden="true"
                  className="absolute -inset-0 translate-x-4 translate-y-4 border-2 border-ink bg-gold"
                />
                <div className="relative border-2 border-ink bg-ink">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src="/profile.jpg"
                      alt="Portrait of Manabjyoti Sarmah"
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 420px"
                      className="object-cover object-top"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/55 via-transparent to-transparent"
                    />
                    <p className="absolute bottom-4 left-4 font-mono text-[0.65rem] font-semibold tracking-[0.3em] text-cream uppercase">
                      From Guwahati — Assam
                    </p>
                  </div>
                  <figcaption className="flex items-center justify-between gap-3 px-4 py-3 text-cream">
                    <span className="font-serif text-lg font-semibold italic">
                      Manab, in his element
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[0.65rem] tracking-[0.2em] uppercase">
                      <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
                      Brahmaputra valley
                    </span>
                  </figcaption>
                </div>

                {/* Rotating badge */}
                <div
                  aria-hidden="true"
                  className="absolute -top-8 -left-4 hidden h-28 w-28 sm:block lg:-left-10"
                >
                  <div className="spin-slow relative h-full w-full">
                    <svg viewBox="0 0 100 100" className="h-full w-full">
                      <defs>
                        <path
                          id="badge-circle"
                          d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0"
                        />
                      </defs>
                      <circle cx="50" cy="50" r="49" className="fill-vermilion" />
                      <circle cx="50" cy="50" r="49" fill="none" strokeWidth="2" className="stroke-ink" />
                      <text className="fill-cream font-mono text-[9.5px] font-semibold tracking-[2.6px] uppercase">
                        <textPath href="#badge-circle">
                          Education · Design · Culture · Climate ·
                        </textPath>
                      </text>
                    </svg>
                    <Asterisk className="absolute top-1/2 left-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-gold" />
                  </div>
                </div>
              </motion.figure>
            </div>

            {/* Stats strip */}
            <dl className="mt-16 grid grid-cols-1 border-2 border-ink bg-cream shadow-[8px_8px_0_0_var(--color-ink)] sm:grid-cols-3">
              {[
                ["9+", "Years of experience"],
                ["50+", "Creative projects"],
                ["4", "Worlds, one desk — school, platform, book, climate"],
              ].map(([value, label], i) => (
                <div
                  key={label}
                  className={`flex flex-col px-6 py-6 sm:px-8 ${i > 0 ? "border-t-2 border-ink sm:border-t-0 sm:border-l-2" : ""}`}
                >
                  <dt className="order-2 mt-1 block text-sm leading-snug text-ink/70">{label}</dt>
                  <dd className="order-1 font-serif text-5xl font-black">
                    {value}
                    <span className="text-vermilion">.</span>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-10 flex items-center gap-2 font-mono text-xs tracking-[0.25em] text-ink/60 uppercase">
              <ArrowDown aria-hidden="true" className="h-4 w-4 text-vermilion" />
              Scroll — the worlds below
            </p>
          </div>
        </section>

        {/* ── Ticker ───────────────────────────────────────────── */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y-2 border-ink bg-vermilion py-3 text-cream"
        >
          <div className="marquee-track flex w-max items-center">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center">
                {tickerItems.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="flex items-center gap-6 pr-6 font-mono text-sm font-semibold tracking-[0.25em] whitespace-nowrap uppercase"
                  >
                    {item}
                    <Asterisk className="h-5 w-5 text-gold" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ── Worlds ───────────────────────────────────────────── */}
        <section id="worlds" aria-labelledby="worlds-heading" className="scroll-mt-24">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12">
            <Reveal>
              <SectionHeading number="01" label="The worlds I build in" id="worlds-heading">
                Four worlds,{" "}
                <span className="font-serif font-semibold normal-case italic text-vermilion">
                  one desk.
                </span>
              </SectionHeading>
            </Reveal>

            <div className="grid gap-5 lg:grid-cols-2">
              {worlds.map((world, i) => {
                const Icon = world.icon;
                return (
                  <Reveal key={world.index} delay={(i % 2) * 0.08} className="h-full">
                    <article
                      className={`group relative flex h-full flex-col overflow-hidden border-2 border-ink p-7 shadow-[6px_6px_0_0_var(--color-ink)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[10px_10px_0_0_var(--color-ink)] sm:p-9 ${world.theme}`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-4 right-3 font-serif text-[7rem] leading-none font-black opacity-[0.13] italic select-none"
                      >
                        {world.index}
                      </span>
                      <div className="relative flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center border-2 border-current">
                          <Icon aria-hidden="true" className="h-5 w-5" />
                        </span>
                        <p className="font-mono text-[0.7rem] font-semibold tracking-[0.25em] uppercase opacity-80">
                          {world.kicker}
                        </p>
                      </div>
                      <h3 className="relative mt-6 font-serif text-4xl leading-[1.05] font-bold tracking-tight sm:text-[2.6rem]">
                        {world.title}
                      </h3>
                      <p className="relative mt-4 flex-1 leading-relaxed opacity-85">
                        {world.body}
                      </p>
                      <ul
                        aria-label={`Focus areas: ${world.title}`}
                        className="relative mt-7 flex flex-wrap gap-2"
                      >
                        {world.tags.map((tag) => (
                          <li
                            key={tag}
                            className={`border px-3 py-1 font-mono text-[0.65rem] font-semibold tracking-[0.18em] uppercase ${world.chip}`}
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                      {world.href && world.hrefLabel && (
                        <p className="relative mt-7">
                          <a
                            href={world.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${world.hrefLabel} (opens in a new tab)`}
                            className="inline-flex items-center gap-1.5 font-mono text-sm font-semibold tracking-[0.15em] uppercase underline decoration-gold decoration-2 underline-offset-5 transition-opacity hover:opacity-80"
                          >
                            {world.hrefLabel}
                            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                          </a>
                        </p>
                      )}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>


        {/* ── Book spotlight ───────────────────────────────────── */}
        <section aria-labelledby="book-heading" className="border-t-2 border-ink bg-cream">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[auto_1fr] lg:gap-20 lg:px-12">
            <Reveal>
              <div className="relative mx-auto w-56 sm:w-64 lg:w-72">
                <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 bg-gold" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/dashavatara-cover.svg"
                  alt="Front cover of The Dashavatara – The Complete Guide to Vishnu's Ten Avatars by Manabjyoti Sarmah"
                  width={680}
                  height={982}
                  loading="lazy"
                  className="relative block h-auto w-full border-2 border-ink shadow-[10px_10px_0_0_var(--color-ink)]"
                />
              </div>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="font-mono text-[0.7rem] font-semibold tracking-[0.25em] text-vermilion-deep uppercase">
                The book · eBook &amp; paperback
              </p>
              <h2 id="book-heading" className="mt-5 font-serif text-5xl leading-[1.02] font-bold tracking-tight sm:text-6xl">
                The Dashavatara
              </h2>
              <p className="mt-4 font-serif text-xl text-ink/70 italic sm:text-2xl">
                “Whenever dharma declines and adharma rises, I manifest Myself.”
                <span className="mt-1 block text-base not-italic">— Bhagavad Gita 4.7</span>
              </p>
              <p className="mt-6 max-w-2xl leading-relaxed text-ink/85">
                The ten incarnations of Lord Vishnu represent a profound spiritual,
                philosophical, and cultural legacy that has shaped Indian civilization
                for millennia. From Matsya, who saved life from the great deluge, to
                Kalki, who will restore righteousness in the times to come, each avatar
                reflects divine wisdom, cosmic purpose, and timeless values.
              </p>
              <ul className="mt-7 grid max-w-2xl gap-3 sm:grid-cols-2">
                {[
                  "Stories and symbolism of all ten avatars",
                  "Philosophy behind each incarnation",
                  "Impact on art, literature, festivals and traditions",
                  "The Dashavatara in today's world",
                ].map((item) => (
                  <li key={item} className="flex gap-3 leading-relaxed text-ink/85">
                    <Asterisk aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-vermilion" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-2xl font-serif text-lg text-ink/80 italic">
                More than mythology — the eternal rhythm of dharma, guiding humanity
                from darkness to light.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="https://store.pothi.com/book/manabjyoti-sarmah-the-dashavatara-the-complete-guide-vishnus-ten-avatars/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-ink bg-vermilion px-7 py-4 font-mono text-sm font-bold tracking-[0.15em] text-cream uppercase shadow-[6px_6px_0_0_var(--color-ink)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_var(--color-ink)]"
                >
                  Buy on Pothi.com
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
                <p className="font-mono text-xs tracking-[0.15em] text-ink/65 uppercase">
                  Paperback · 241 pages · ₹580 · Ships within India
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── Projects ─────────────────────────────────────────── */}
        <div className="border-y-2 border-ink bg-cream-deep/60">
          <ProjectsSection />
        </div>

        {/* ── Services ─────────────────────────────────────────── */}
        <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-ink text-cream">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12">
            <Reveal>
              <SectionHeading number="03" label="What I can do for you" id="services-heading" dark>
                Services,{" "}
                <span className="font-serif font-semibold normal-case italic text-gold">
                  without the fluff.
                </span>
              </SectionHeading>
            </Reveal>

            <ol className="border-t-2 border-cream/25">
              {services.map((service, i) => {
                const Icon = service.icon;
                return (
                  <li key={service.title}>
                    <Reveal delay={i * 0.05}>
                      <div className="group grid gap-4 border-b-2 border-cream/25 py-8 transition-colors duration-300 hover:bg-cream/[0.04] sm:grid-cols-[auto_1fr_auto] sm:items-center sm:gap-8 sm:px-4">
                        <span className="flex items-center gap-4">
                          <span className="font-serif text-3xl font-black text-vermilion italic">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="flex h-12 w-12 items-center justify-center border-2 border-cream/40 text-gold transition-colors group-hover:border-gold">
                            <Icon aria-hidden="true" className="h-5 w-5" />
                          </span>
                        </span>
                        <span>
                          <h3 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
                            {service.title}
                          </h3>
                          <span className="mt-2 block max-w-2xl leading-relaxed text-cream/75">
                            {service.body}
                          </span>
                        </span>
                        <span className="font-mono text-[0.7rem] font-semibold tracking-[0.25em] text-gold uppercase sm:text-right">
                          {service.category}
                        </span>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>

            {/* Skills */}
            <div className="mt-16 grid gap-10 md:grid-cols-3">
              {skillGroups.map((group) => {
                const Icon = group.icon;
                return (
                  <Reveal key={group.heading}>
                    <h3 className="flex items-center gap-2.5 font-mono text-sm font-semibold tracking-[0.3em] text-gold uppercase">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                      {group.heading}
                    </h3>
                    <ul className="mt-5 space-y-0">
                      {group.skills.map((skill) => (
                        <li
                          key={skill}
                          className="border-b border-cream/20 py-3 text-lg font-medium transition-colors hover:text-gold"
                        >
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Manifesto ────────────────────────────────────────── */}
        <section aria-label="Working philosophy" className="paper">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12">
            <Reveal>
              <p className="max-w-5xl font-serif text-4xl leading-[1.15] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                A school runs on systems. A region runs on{" "}
                <span className="text-vermilion italic">stories</span>. I spend
                my days building both —{" "}
                <span className="underline decoration-gold decoration-[0.08em] underline-offset-8">
                  carefully, and in public.
                </span>
              </p>
              <p className="mt-8 font-mono text-xs tracking-[0.3em] text-ink/60 uppercase">
                — Manabjyoti Sarmah, Guwahati
              </p>
            </Reveal>
          </div>
        </section>


        {/* ── Gallery / field notes ────────────────────────────── */}
        <section id="gallery" aria-labelledby="gallery-heading" className="scroll-mt-24 border-t-2 border-ink bg-cream-deep/60">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12">
            <Reveal>
              <SectionHeading number="04" label="Field notes · @manabsarmah" id="gallery-heading">
                From my camera roll,{" "}
                <span className="font-serif font-semibold normal-case italic text-vermilion">
                  with love.
                </span>
              </SectionHeading>
            </Reveal>
            <Reveal>
              <p className="-mt-6 mb-12 max-w-2xl leading-relaxed text-ink/75">
                Wetlands at sunset, hill towns, national parks and one very loud
                night in Guwahati. Tap any frame to see the original post on Instagram.
              </p>
            </Reveal>
            <div className="columns-2 gap-5 md:columns-3 xl:columns-4 [&>*]:mb-5">
              {gallery.map((photo, i) => (
                <Reveal key={photo.src} delay={(i % 4) * 0.06} className="break-inside-avoid">
                  <a
                    href={photo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${photo.place} — view on Instagram (opens in a new tab)`}
                    className={`group block border-2 border-ink bg-cream p-2.5 pb-3 shadow-[6px_6px_0_0_var(--color-ink)] transition-all duration-300 hover:-translate-y-1 hover:rotate-0 hover:shadow-[10px_10px_0_0_var(--color-vermilion)] ${i % 2 ? "rotate-[0.7deg]" : "-rotate-[0.7deg]"}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.src}
                      alt={`Instagram photo by Manabjyoti Sarmah — ${photo.place}`}
                      loading="lazy"
                      className={`block w-full border border-ink/20 object-cover ${photo.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
                    />
                    <span className="mt-3 flex items-baseline justify-between gap-2 px-1">
                      <span className="font-serif text-lg leading-tight font-bold">{photo.place}</span>
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-vermilion transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                    <span className="mt-1 block px-1 font-serif text-sm text-ink/65 italic">{photo.note}</span>
                  </a>
                </Reveal>
              ))}
            </div>
            <Reveal>
              <p className="mt-10 text-center">
                <a
                  href="https://instagram.com/manabsarmah"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-sm font-bold tracking-[0.15em] uppercase underline decoration-vermilion decoration-2 underline-offset-6 transition-opacity hover:opacity-75"
                >
                  Follow @manabsarmah on Instagram
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </p>
            </Reveal>
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────────────── */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-24 border-t-2 border-ink bg-vermilion text-cream"
        >
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28 lg:px-12">
            <Reveal>
              <p className="font-mono text-xs font-semibold tracking-[0.3em] uppercase">
                05 — Contact
              </p>
              <h2
                id="contact-heading"
                className="mt-4 text-[13vw] leading-[0.9] font-black tracking-[-0.02em] uppercase sm:text-7xl lg:text-8xl"
              >
                Let’s build
                <span className="text-outline-cream block">something</span>
                <span className="font-serif font-semibold normal-case italic">
                  that lasts.
                </span>
              </h2>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/90">
                Available for freelance work, creative collaborations,
                educational systems, technical assistance, AI media editing,
                and modern digital solutions.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 border-2 border-ink bg-ink px-6 py-3.5 font-mono text-sm font-semibold tracking-[0.12em] text-cream uppercase shadow-[6px_6px_0_0_var(--color-gold)] transition-all hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_var(--color-gold)]"
                >
                  <Mail aria-hidden="true" className="h-5 w-5" />
                  Email me
                </a>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-cream bg-transparent px-6 py-3.5 font-mono text-sm font-semibold tracking-[0.12em] text-cream uppercase transition-all hover:-translate-y-0.5 hover:bg-cream hover:text-vermilion-deep"
                >
                  <MessageCircle aria-hidden="true" className="h-5 w-5" />
                  WhatsApp
                </a>
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 border-2 border-cream/60 bg-transparent px-6 py-3.5 font-mono text-sm font-semibold tracking-[0.12em] text-cream uppercase transition-all hover:-translate-y-0.5 hover:border-cream"
                >
                  <Download aria-hidden="true" className="h-5 w-5" />
                  Résumé
                </a>
              </div>

              <p className="mt-10">
                <a
                  href={`mailto:${EMAIL}`}
                  className="font-serif text-2xl font-semibold break-all italic underline decoration-gold decoration-2 underline-offset-6 transition-opacity hover:opacity-85 sm:text-3xl"
                >
                  {EMAIL}
                </a>
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="bg-ink text-cream">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-5 px-5 py-10 sm:px-8 lg:px-12">
          <div>
            <p className="text-lg font-black tracking-tight uppercase">
              Manabjyoti Sarmah
            </p>
            <p className="mt-1 font-mono text-[0.65rem] tracking-[0.25em] text-cream/60 uppercase">
              Guwahati · Assam · Where the Northeast gathers
            </p>
          </div>
          <ul aria-label="Social profiles" className="flex flex-wrap gap-x-6 gap-y-2">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (opens in a new tab)`}
                  className="inline-flex items-center gap-1 font-mono text-sm font-semibold tracking-[0.15em] uppercase underline decoration-vermilion decoration-2 underline-offset-5 transition-colors hover:text-gold"
                >
                  {social.label}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
          <p className="w-full border-t border-cream/20 pt-5 font-mono text-xs text-cream/55">
            © {year} Manabjyoti Sarmah. Built in Guwahati, on the banks of the
            Brahmaputra.
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Manabjyoti Sarmah on WhatsApp (opens in a new tab)"
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 border-2 border-ink bg-gold px-4 py-3 font-mono text-xs font-bold tracking-[0.15em] text-ink uppercase shadow-[5px_5px_0_0_var(--color-ink)] transition-all hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_var(--color-ink)]"
      >
        <MessageCircle aria-hidden="true" className="h-5 w-5" />
        WhatsApp
      </a>
    </div>
  );
}
