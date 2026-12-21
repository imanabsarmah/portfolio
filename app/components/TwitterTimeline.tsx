"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { FALLBACK_POSTS, type XPost } from "./x-posts-data";

export function XLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

/**
 * Recent @manabsays posts as native cards in the site's editorial identity.
 *
 * The old X timeline iframe rendered blank (X serves an empty/login-walled
 * frame to many visitors, and the fallback hid as soon as any iframe
 * existed). Now last-known posts render immediately — including in
 * server-rendered HTML — and /api/x-posts swaps in live posts when X's
 * syndication endpoint allows the fetch. The section can never be blank.
 */
export default function TwitterTimeline() {
  const [posts, setPosts] = useState<XPost[]>(FALLBACK_POSTS);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/x-posts")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { posts?: XPost[] } | null) => {
        if (!cancelled && data?.posts && data.posts.length > 0) {
          setPosts(data.posts);
        }
      })
      .catch(() => {
        // Keep the last-known posts already on screen.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-0 translate-x-3 translate-y-3 border-2 border-ink bg-vermilion sm:translate-x-4 sm:translate-y-4"
      />
      <div className="relative border-2 border-ink bg-cream p-4 shadow-[8px_8px_0_0_var(--color-gold)] sm:p-6">
        <p className="mb-4 flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.25em] uppercase">
          <XLogo className="h-3.5 w-3.5" />
          @manabsays on X
        </p>
        <ul className="space-y-4">
          {posts.map((post) => {
            const date = formatDate(post.date);
            return (
              <li key={post.id}>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block border-2 border-ink bg-cream p-4 shadow-[5px_5px_0_0_var(--color-ink)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_var(--color-vermilion)] focus-visible:-translate-y-0.5 focus-visible:shadow-[7px_7px_0_0_var(--color-vermilion)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-5"
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-mono text-xs font-semibold tracking-[0.15em] uppercase">
                      manab jyoti sarmah{" "}
                      <span className="text-ink/55 normal-case">@manabsays</span>
                    </span>
                    {date && (
                      <time
                        dateTime={post.date ?? undefined}
                        className="shrink-0 font-mono text-xs text-ink/55"
                      >
                        {date}
                      </time>
                    )}
                  </span>
                  <span className="mt-2 block leading-relaxed whitespace-pre-wrap text-ink/90">
                    {post.text}
                  </span>
                  <span className="mt-3 inline-flex items-center gap-1 font-mono text-xs font-bold tracking-[0.15em] text-vermilion uppercase">
                    View on X
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                    />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className="mt-5 text-center">
          <a
            href="https://x.com/manabsays"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-sm font-bold tracking-[0.15em] uppercase underline decoration-vermilion decoration-2 underline-offset-6 transition-opacity hover:opacity-75"
          >
            More posts on X
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </p>
      </div>
    </div>
  );
}
