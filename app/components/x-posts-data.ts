export type XPost = {
  id: string;
  text: string;
  /** ISO date string, or null when unknown. */
  date: string | null;
  url: string;
};

/**
 * Last-known posts by @manabsays, verified from public sources on
 * 22-12-2026. These render immediately (including in server-rendered HTML)
 * and stay if the live syndication fetch fails, so the section can never
 * render blank. Refresh this list whenever newer posts are confirmed, or
 * rely on /api/x-posts replacing it with live data when X allows the fetch.
 */
export const FALLBACK_POSTS: XPost[] = [
  {
    id: "fallback-better-call-saul",
    text: "Better Call Saul is arguably the best spinoff show ever made, Only if we could watch a movie of Mike's Past.",
    date: "2022-08-16",
    url: "https://x.com/manabsays",
  },
  {
    id: "fallback-litecoin",
    text: "Those who fell for the fake news and bought without rechecking. #Litecoin",
    date: "2021-09-13",
    url: "https://x.com/manabsays",
  },
];
