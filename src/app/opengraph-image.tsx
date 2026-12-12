import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/data/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const logo = await readFile(join(process.cwd(), "public/brand/qub-ai-logo-social.png"));

/** 1200x630 social preview: dark technical background, green glow, gold rule, wordmark. */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "radial-gradient(ellipse 70% 80% at 50% -10%, rgba(34,197,94,0.42), #00080b 70%)",
          color: "#f0f6fa",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, color: "#e6c766", fontSize: 28, letterSpacing: 4 }}>
          <div style={{ width: 64, height: 2, background: "#d4af37" }} />
          SOFTWARE ENGINEERING STUDIO
        </div>
        <img
          src={`data:image/png;base64,${logo.toString("base64")}`}
          width={510}
          height={170}
          style={{ display: "block", width: 510, height: 170, objectFit: "contain", objectPosition: "left center", marginTop: 36 }}
        />
        <div style={{ display: "flex", marginTop: 28, fontSize: 38, color: "#91adbf", maxWidth: 900 }}>
          We engineer software that is built to last.
        </div>
      </div>
    ),
    { ...size },
  );
}
