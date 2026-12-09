import { ImageResponse } from "next/og";

import { getProjectBySlug } from "@/lib/projects";
import { SITE_NAME } from "@/lib/site";

export const runtime = "nodejs";
export const alt = "Project brief — jonkeen.dev";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const context = project?.context ?? "Project";
  const title = project?.title ?? SITE_NAME;
  const tagline = project?.tagline ?? "Engineering brief";

  return new ImageResponse(
    <div
      style={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        backgroundColor: "#050d10",
        color: "#e6f6fa",
        padding: "72px",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      }}
    >
      <div
        style={{
          fontSize: 22,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "#22d3ee",
        }}
      >
        {context}
      </div>
      <div
        style={{
          fontSize: 64,
          fontWeight: 600,
          letterSpacing: "-0.04em",
          marginTop: 18,
          lineHeight: 1.1,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontSize: 28,
          color: "#8bc3d4",
          marginTop: 24,
          lineHeight: 1.4,
          maxWidth: 960,
        }}
      >
        {tagline}
      </div>
      <div
        style={{
          width: 120,
          height: 4,
          backgroundColor: "#22d3ee",
          borderRadius: 2,
          marginTop: 40,
        }}
      />
      <div style={{ fontSize: 24, color: "#6aa0b2", marginTop: 24 }}>{SITE_NAME}</div>
    </div>,
    { ...size },
  );
}
