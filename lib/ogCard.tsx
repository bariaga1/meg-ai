import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Shared link-preview card for opengraph-image and twitter-image. */
export const OG_ALT =
  "Omega Bariagaber, technical implementation leader in applied AI and data integration. Portfolio and Meg, his resume chat.";
export const OG_SIZE = { width: 1200, height: 630 };

// The site's palette (app/globals.css).
const PAPER = "#f4f3ee";
const INK = "#2a2622";
const INK_SOFT = "#5c554e";
const PINE = "#1f6f5c";
const SUN = "#f2b93b";
const CORAL = "#ec7b5f";
const DARK = "#24211d";

const BAND = 72;

/** The first two highlights from the scrolling strip; three overflow the card. */
const STATS = [
  { metric: "$5M+", text: "in at-risk accounts renewed" },
  { metric: "25+", text: "Fortune 100 implementations launched" },
];

// Read once per server instance; none of these change per request.
const photo = readFile(join(process.cwd(), "public/images/omega-cutout.png")).then(
  (buf) => `data:image/png;base64,${buf.toString("base64")}`,
);
const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));
const fonts = Promise.all([font("SchibstedGrotesk-500.ttf"), font("SchibstedGrotesk-700.ttf")]);

export async function renderOgCard() {
  const [src, [medium, bold]] = await Promise.all([photo, fonts]);
  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: PAPER,
          color: INK,
          fontFamily: "Schibsted Grotesk",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 80px",
            maxWidth: 760,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", width: 44, height: 13, borderRadius: 999, overflow: "hidden" }}>
              <div style={{ flex: 1, background: CORAL }} />
              <div style={{ flex: 1, background: SUN }} />
              <div style={{ flex: 1, background: PINE }} />
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" }}>
              Portfolio
            </div>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 22,
              fontSize: 100,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
            }}
          >
            <span>Omega</span>
            <span>Bariagaber</span>
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 26,
              fontSize: 32,
              fontWeight: 500,
              lineHeight: 1.3,
              letterSpacing: "-0.015em",
              color: INK_SOFT,
              maxWidth: 600,
            }}
          >
            Technical implementation leader in applied AI and data integration.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 34,
              alignSelf: "flex-start",
              borderRadius: 10,
              padding: "12px 24px",
              background: PINE,
              color: "#fff",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            Ask Meg about my work
          </div>
        </div>

        <div
          style={{
            height: BAND,
            display: "flex",
            alignItems: "center",
            gap: 56,
            padding: "0 80px",
            background: DARK,
            color: "#f4f1ea",
            fontSize: 22,
            fontWeight: 500,
          }}
        >
          {STATS.map((stat) => (
            <div key={stat.metric} style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
              <span style={{ color: SUN, fontSize: 28, fontWeight: 700 }}>{stat.metric}</span>
              <span>{stat.text}</span>
            </div>
          ))}
        </div>

        {/* The cutout stands on the dark band, as in the hero. */}
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img
          src={src}
          width={390}
          height={520}
          alt=""
          style={{ position: "absolute", right: 70, bottom: BAND }}
        />
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Schibsted Grotesk", data: medium, weight: 500, style: "normal" },
        { name: "Schibsted Grotesk", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}
