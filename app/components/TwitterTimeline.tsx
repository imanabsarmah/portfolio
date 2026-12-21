"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

declare global {
  interface Window {
    twttr?: {
      widgets: {
        load: (element?: HTMLElement | null) => void;
        bind: (event: string, callback: (event: { target: HTMLElement }) => void) => void;
      };
    };
  }
}

export function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/**
 * Official X embedded timeline for @manabsays, lazy-loaded when the section
 * approaches the viewport. A designed fallback card sits underneath and stays
 * visible if X's widget script is blocked (ad-blockers) or fails to render,
 * so the section never looks broken or empty.
 */
export default function TwitterTimeline() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let started = false;
    let observer: IntersectionObserver | null = null;
    let poll: number | undefined;

    const start = () => {
      if (started) return;
      started = true;
      observer?.disconnect();

      const loadWidgets = () => {
        window.twttr?.widgets.load(frame);
        // The widget replaces the anchor with an iframe when it renders.
        poll = window.setInterval(() => {
          if (frame.querySelector("iframe")) {
            setRendered(true);
            window.clearInterval(poll);
          }
        }, 400);
        window.setTimeout(() => window.clearInterval(poll), 15000);
      };

      if (window.twttr?.widgets) {
        loadWidgets();
        return;
      }
      const script = document.createElement("script");
      script.src = "https://platform.twitter.com/widgets.js";
      script.async = true;
      script.charset = "utf-8";
      script.onload = loadWidgets;
      // onerror: fallback card simply stays visible.
      document.body.appendChild(script);
    };

    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) start();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(frame);
    return () => {
      observer?.disconnect();
      window.clearInterval(poll);
    };
  }, []);

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-0 translate-x-3 translate-y-3 border-2 border-ink bg-vermilion sm:translate-x-4 sm:translate-y-4"
      />
      <div
        ref={frameRef}
        className="relative min-h-[600px] overflow-hidden border-2 border-ink bg-cream shadow-[8px_8px_0_0_var(--color-gold)]"
      >
        {!rendered && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <span className="flex h-16 w-16 items-center justify-center border-2 border-ink bg-ink text-cream shadow-[5px_5px_0_0_var(--color-vermilion)]">
              <XLogo className="h-7 w-7" />
            </span>
            <p className="font-serif text-2xl font-bold italic sm:text-3xl">
              Science, animals, movies &amp; music —
            </p>
            <p className="max-w-md leading-relaxed text-ink/70">
              Notes and reactions from Guwahati, posted as they happen.
              Recent posts load here; if your browser blocks X embeds, the
              timeline is one tap away.
            </p>
            <a
              href="https://x.com/manabsays"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 border-2 border-ink bg-vermilion px-6 py-3.5 font-mono text-sm font-semibold tracking-[0.12em] text-cream uppercase shadow-[6px_6px_0_0_var(--color-ink)] transition-all hover:-translate-y-0.5 hover:shadow-[8px_8px_0_0_var(--color-ink)]"
            >
              <XLogo className="h-4 w-4" />
              Follow @manabsays
              <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        )}
        <a
          className="twitter-timeline block h-0 overflow-hidden opacity-0"
          href="https://twitter.com/manabsays?ref_src=twsrc%5Etfw"
          data-height="600"
          data-theme="light"
          data-chrome="noheader nofooter noborders transparent"
          data-dnt="true"
          data-tweet-limit="5"
          aria-label="Recent posts by @manabsays on X"
        >
          Posts by @manabsays
        </a>
      </div>
    </div>
  );
}
