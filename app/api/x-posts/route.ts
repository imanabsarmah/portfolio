import { FALLBACK_POSTS, type XPost } from "../../components/x-posts-data";

// Re-check X at most once an hour; visitors get the cached result.
export const revalidate = 3600;

const SCREEN_NAME = "manabsays";
const SYNDICATION_URL = `https://syndication.twitter.com/srv/timeline-profile/screen-name/${SCREEN_NAME}`;

/**
 * Best-effort live fetch of @manabsays posts from X's public syndication
 * endpoint (the same source the old timeline widget used — no API key, no
 * login). X frequently rate-limits this endpoint (HTTP 429) and the X
 * timeline iframe now renders blank for many visitors, so this route is
 * strictly an enhancement: on any failure it returns the last-known
 * FALLBACK_POSTS and the section still shows real post cards.
 */
export async function GET() {
  try {
    const res = await fetch(SYNDICATION_URL, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17 Safari/605.1.15",
        Accept: "text/html",
        "Accept-Language": "en-US",
      },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`syndication HTTP ${res.status}`);
    const html = await res.text();
    const posts = parseSyndication(html);
    if (posts.length === 0) throw new Error("no posts parsed");
    return Response.json(
      { posts, source: "live" },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } },
    );
  } catch {
    return Response.json(
      { posts: FALLBACK_POSTS, source: "fallback" },
      { headers: { "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600" } },
    );
  }
}

/** Extract tweet-like objects from the __NEXT_DATA__ JSON embedded in the page. */
function parseSyndication(html: string): XPost[] {
  const match = html.match(
    /<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/,
  );
  if (!match) return [];
  let data: unknown;
  try {
    data = JSON.parse(match[1]);
  } catch {
    return [];
  }
  const found = new Map<string, XPost>();
  walk(data, (node) => {
    const post = toPost(node);
    if (post && !found.has(post.id)) found.set(post.id, post);
  });
  return [...found.values()]
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""))
    .slice(0, 5);
}

function walk(value: unknown, visit: (node: Record<string, unknown>) => void): void {
  if (Array.isArray(value)) {
    for (const item of value) walk(item, visit);
  } else if (value && typeof value === "object") {
    const node = value as Record<string, unknown>;
    visit(node);
    for (const item of Object.values(node)) walk(item, visit);
  }
}

function toPost(node: Record<string, unknown>): XPost | null {
  const text =
    typeof node.full_text === "string"
      ? node.full_text
      : typeof node.text === "string"
        ? node.text
        : null;
  const id =
    typeof node.id_str === "string"
      ? node.id_str
      : typeof node.id === "string" && /^\d{10,}$/.test(node.id)
        ? node.id
        : null;
  if (!text || !id) return null;
  // Only keep Manab's own posts when author info is present.
  const user = node.user as Record<string, unknown> | undefined;
  const screenName =
    typeof user?.screen_name === "string" ? user.screen_name.toLowerCase() : null;
  if (screenName && screenName !== SCREEN_NAME) return null;
  const created =
    typeof node.created_at === "string" ? new Date(node.created_at) : null;
  return {
    id,
    text: cleanText(text),
    date: created && !Number.isNaN(created.getTime()) ? created.toISOString() : null,
    url: `https://x.com/${SCREEN_NAME}/status/${id}`,
  };
}

/** Strip trailing t.co media links; keep the words. */
function cleanText(text: string): string {
  return text.replace(/\s*https:\/\/t\.co\/\w+\s*$/g, "").trim();
}
