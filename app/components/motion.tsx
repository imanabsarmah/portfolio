"use client";

/**
 * Shared motion primitives for the editorial redesign.
 * Transform/opacity only, everything honours prefers-reduced-motion,
 * and pointer-driven effects only engage on fine pointers (mouse/trackpad).
 */

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";
import { Asterisk } from "lucide-react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* ── Scroll progress bar ─────────────────────────────────────────────── */
export function ScrollProgress() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.4,
  });
  if (reduceMotion) return null;
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-vermilion"
    />
  );
}

/* ── Line-mask reveal (headline lines rise out of a clipped mask) ───── */
export function MaskedLine({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  // Observe the mask itself: the clipped line inside would never
  // register as intersecting while translated out of view.
  const inView = useInView(ref, { once: true, margin: "0px" });
  return (
    <span
      ref={ref}
      className={`block overflow-hidden pb-[0.08em] -mb-[0.08em] ${className ?? ""}`}
    >
      <motion.span
        className="reveal-mask block will-change-transform"
        initial={reduceMotion ? false : { y: "112%" }}
        animate={inView || reduceMotion ? { y: 0 } : undefined}
        transition={{ duration: 0.6, delay: Math.min(delay, 0.12), ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* ── Word-by-word reveal for the manifesto ───────────────────────────── */
export function WordReveal({
  segments,
  className,
}: {
  segments: { text: string; className?: string }[];
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  let wordIndex = 0;
  return (
    <span className={className}>
      {segments.map((segment, s) => (
        <span key={s} className={segment.className}>
          {segment.text.split(" ").map((word, w) => {
            const i = wordIndex++;
            return (
              <motion.span
                key={w}
                className="reveal-fade inline-block will-change-transform"
                initial={reduceMotion ? false : { opacity: 0, y: "0.2em" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20px" }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.02, 0.5), ease: EASE }}
              >
                {word}
                {w < segment.text.split(" ").length - 1 ? " " : ""}
              </motion.span>
            );
          })}
          {s < segments.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

/* ── Animated stat counter ───────────────────────────────────────────── */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  // Server-render the final value so no-JS visitors, search engines and
  // screen readers see the real number; the count-up animates on top.
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
      onComplete: () => setDisplay(value),
    });
    return () => controls.stop();
  }, [inView, value, reduceMotion]);

  return (
    <span ref={ref} aria-label={`${value}${suffix}`}>
      <span aria-hidden="true">
        {reduceMotion ? value : display}
        {suffix}
      </span>
    </span>
  );
}

/* ── Magnetic hover wrapper (fine pointers only) ─────────────────────── */
export function Magnetic({
  children,
  strength = 0.28,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 180, damping: 16, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 180, damping: 16, mass: 0.35 });

  function onMove(event: React.PointerEvent) {
    if (reduceMotion || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  }
  function onLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}

/* ── Scroll-parallax wrapper ─────────────────────────────────────────── */
export function Parallax({
  children,
  distance = 36,
  className,
}: {
  children: React.ReactNode;
  distance?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  return (
    <div ref={ref} className={className}>
      <motion.div style={reduceMotion ? undefined : { y }} className="h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

/* ── Pointer tilt (fine pointers only) ───────────────────────────────── */
export function Tilt({
  children,
  max = 7,
  className,
}: {
  children: React.ReactNode;
  max?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 160, damping: 18 });

  function onMove(event: React.PointerEvent) {
    if (reduceMotion || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * max * 2);
    rotateX.set(-py * max * 2);
  }
  function onLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={className}
      style={{ perspective: 900 }}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ── Velocity-reactive marquee ticker ────────────────────────────────── */
export function Ticker({ items }: { items: string[] }) {
  const reduceMotion = useReducedMotion();
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(-1);
  const hovered = useRef(false);

  useAnimationFrame((_, delta) => {
    if (reduceMotion) return;
    let moveBy = direction.current * 2.6 * (delta / 1000); // % per second, base pace
    const factor = velocityFactor.get();
    if (factor < 0) direction.current = 1;
    else if (factor > 0) direction.current = -1;
    moveBy += direction.current * moveBy * Math.abs(factor);
    if (hovered.current) moveBy *= 0.12; // ease to a near-pause under the cursor
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-y-2 border-ink bg-vermilion py-3 text-cream"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") hovered.current = true;
      }}
      onPointerLeave={() => {
        hovered.current = false;
      }}
    >
      <motion.div style={{ x }} className="flex w-max items-center will-change-transform">
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex items-center">
            {items.map((item) => (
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
      </motion.div>
    </div>
  );
}
