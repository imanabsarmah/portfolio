import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const alt =
  "Manabjyoti Sarmah — Systems that run a school. Stories that carry a region.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const CREAM = "#f4ede1";
const INK = "#17120d";
const VERMILION = "#c7331b";
const GOLD = "#d9a441";

// Static TTF instances from the Google Fonts CSS API (an old UA string makes
// it serve .ttf, which satori can parse; variable fonts crash it). Any failure
// falls back to satori's bundled font so the card still renders.
const FONT_CSS_URL =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,700;1,9..144,400&family=Archivo:wght@700&family=IBM+Plex+Mono:wght@600&display=swap";

async function loadFonts() {
  try {
    const cssRes = await fetch(FONT_CSS_URL, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 6.1)" },
    });
    if (!cssRes.ok) return [];
    const css = await cssRes.text();
    const blocks = css.match(/@font-face\s*{[^}]+}/g) ?? [];
    const loaded = await Promise.all(
      blocks.map(async (block) => {
        const family = block.match(/font-family:\s*'([^']+)'/)?.[1];
        const style = block.match(/font-style:\s*(\w+)/)?.[1];
        const weight = Number(block.match(/font-weight:\s*(\d+)/)?.[1]);
        const url = block.match(/url\((https:[^)]+\.ttf)\)/)?.[1];
        if (!family || !url || !weight) return null;
        try {
          const res = await fetch(url);
          if (!res.ok) return null;
          return {
            name: family,
            data: await res.arrayBuffer(),
            weight: weight as 400 | 600 | 700,
            style: (style === "italic" ? "italic" : "normal") as
              | "normal"
              | "italic",
          };
        } catch {
          return null;
        }
      }),
    );
    return loaded.filter((f) => f !== null);
  } catch {
    return [];
  }
}

async function loadPhoto(): Promise<string | null> {
  try {
    // The hero photo ships as an SVG wrapping a base64 JPEG (the repo push
    // path is text-only); unwrap it for satori, which needs the raw image.
    const svg = await readFile(
      path.join(process.cwd(), "public", "profile.svg"),
      "utf8",
    );
    const base64 = svg.match(/data:image\/jpeg;base64,([A-Za-z0-9+/=]+)/)?.[1];
    return base64 ? `data:image/jpeg;base64,${base64}` : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const [fonts, photo] = await Promise.all([loadFonts(), loadPhoto()]);
  const serif = fonts.some((f) => f.name === "Fraunces")
    ? "Fraunces"
    : "serif";
  const mono = fonts.some((f) => f.name === "IBM Plex Mono")
    ? "IBM Plex Mono"
    : "monospace";
  const sans = fonts.some((f) => f.name === "Archivo") ? "Archivo" : "sans-serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          backgroundColor: CREAM,
          color: INK,
        }}
      >
        <div style={{ width: 18, height: "100%", backgroundColor: VERMILION }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flexGrow: 1,
            padding: "52px 60px 44px 60px",
          }}
        >
          <div
            style={{
              fontFamily: mono,
              fontWeight: 600,
              fontSize: 29,
              letterSpacing: 2,
              color: VERMILION,
            }}
          >
            MANABJYOTI SARMAH
          </div>
          <div
            style={{
              fontFamily: serif,
              fontWeight: 700,
              fontSize: 78,
              lineHeight: 1.04,
              marginTop: 30,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Systems that</span>
            <span>run a school.</span>
          </div>
          <div
            style={{
              fontFamily: serif,
              fontStyle: "italic",
              fontSize: 64,
              lineHeight: 1.08,
              color: VERMILION,
              marginTop: 14,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Stories that carry</span>
            <span>a region.</span>
          </div>
          <div
            style={{
              width: 118,
              height: 8,
              backgroundColor: GOLD,
              marginTop: 28,
            }}
          />
          <div
            style={{
              fontFamily: sans,
              fontWeight: 700,
              fontSize: 25,
              letterSpacing: 1,
              marginTop: 20,
            }}
          >
            KEA · RENSIKANE · THE DASHAVATARA
          </div>
          <div style={{ display: "flex", flexGrow: 1 }} />
          <div
            style={{
              fontFamily: mono,
              fontWeight: 600,
              fontSize: 33,
            }}
          >
            manab.vercel.app
          </div>
          <div
            style={{
              fontFamily: mono,
              fontWeight: 600,
              fontSize: 21,
              letterSpacing: 2,
              color: "#6b5b45",
              marginTop: 6,
            }}
          >
            GUWAHATI, ASSAM
          </div>
        </div>
        <div style={{ width: 6, height: "100%", backgroundColor: GOLD }} />
        {photo ? (
          <img
            src={photo}
            alt=""
            width={396}
            height={630}
            style={{
              width: 396,
              height: 630,
              objectFit: "cover",
              objectPosition: "center 62%",
            }}
          />
        ) : (
          <div
            style={{
              width: 396,
              height: "100%",
              backgroundColor: INK,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: CREAM,
              fontFamily: serif,
              fontStyle: "italic",
              fontSize: 44,
              padding: 40,
              textAlign: "center",
            }}
          >
            Where the Northeast gathers
          </div>
        )}
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
