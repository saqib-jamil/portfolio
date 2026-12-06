import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link preview for LinkedIn, Slack, WhatsApp, etc.: face, name, role and core stack. */
export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", site.photo));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#f1f2ef",
          color: "#14161b",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 56px 64px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#5a5f6a", fontFamily: "monospace" }}>
            <div style={{ width: 12, height: 12, borderRadius: 999, background: "#1d7a4c" }} />
            {site.title}, {site.location}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: 112, lineHeight: 1, letterSpacing: -3 }}>
              Saqib Jamil<span style={{ color: "#2343cf" }}>.</span>
            </div>
            <div style={{ marginTop: 24, fontSize: 34, lineHeight: 1.25, color: "#5a5f6a" }}>
              Test automation and hands-on QA for web and native mobile products.
            </div>
          </div>
          <div
            style={{
              display: "flex",
              borderTop: "2px solid #d6d9d3",
              paddingTop: 24,
              fontSize: 24,
              color: "#5a5f6a",
              fontFamily: "monospace",
            }}
          >
            Playwright, Appium, Postman, SQL, CI/CD
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs a plain img */}
        <img src={photoSrc} width={420} height={630} alt="" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
      </div>
    ),
    size,
  );
}
