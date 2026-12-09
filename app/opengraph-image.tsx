import { ImageResponse } from "next/og";

import { AUTHOR_NAME, SITE_NAME } from "@/lib/site";

export const runtime = "nodejs";

export const alt = `${SITE_NAME} | ${AUTHOR_NAME}, Software Engineer`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#050d10",
        color: "#e6f6fa",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          fontSize: 72,
          fontWeight: 600,
          letterSpacing: "-0.04em",
          marginBottom: 14,
        }}
      >
        {SITE_NAME}
      </div>
      <div
        style={{
          fontSize: 40,
          fontWeight: 500,
          letterSpacing: "-0.02em",
          color: "#8bc3d4",
          marginBottom: 10,
        }}
      >
        {AUTHOR_NAME}
      </div>
      <div
        style={{
          fontSize: 26,
          color: "#22d3ee",
          marginBottom: 34,
        }}
      >
        Software Engineer · IT PM &amp; Business Analyst
      </div>
      <div
        style={{
          width: 120,
          height: 4,
          backgroundColor: "#22d3ee",
          borderRadius: 2,
        }}
      />
    </div>,
    {
      ...size,
    },
  );
}
