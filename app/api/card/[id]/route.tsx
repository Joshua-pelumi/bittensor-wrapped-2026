import { ImageResponse } from "next/og";
import { findPerson, personaOf } from "@/lib/persona";

export const runtime = "nodejs";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const url = new URL(req.url);
  const story = url.searchParams.get("size") === "story";
  const w = 1080, h = story ? 1920 : 630;
  const w2 = story ? 1080 : 1200;
  const p = findPerson(params.id.replace(/\.png$/, ""));
  const name = p ? p.name : "Bittensor Wrapped";
  const { persona, line } = p ? personaOf(p) : { persona: "2026", line: "The year in Bittensor." };
  const stats: [string, string][] = p
    ? [["Subnets", String(p.netuids.length || "—")], ["Projects", String(p.projects.length)], ["Role", p.role]]
    : [];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
        background: "radial-gradient(circle at 80% 10%, #12343a 0%, #07080c 60%)", color: "#f4f5f7", padding: story ? 90 : 60, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", color: "#2ee6d6", fontSize: story ? 34 : 24, letterSpacing: 6 }}>BITTENSOR WRAPPED 2026</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: story ? 140 : 92, fontWeight: 700, color: "#2ee6d6", lineHeight: 1 }}>{persona}</div>
          <div style={{ display: "flex", fontSize: story ? 64 : 40, marginTop: 24 }}>{name}</div>
          <div style={{ display: "flex", fontSize: story ? 40 : 28, color: "#8a90a6", marginTop: 20 }}>{line}</div>
        </div>
        <div style={{ display: "flex", gap: 40 }}>
          {stats.map(([k, v]) => (
            <div key={k} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: story ? 80 : 52, fontWeight: 700 }}>{v}</div>
              <div style={{ display: "flex", fontSize: story ? 28 : 20, color: "#8a90a6" }}>{k}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { width: w2, height: h }
  );
}
