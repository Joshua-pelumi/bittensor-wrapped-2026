import type { Metadata } from "next";
import { findPerson, personaOf } from "@/lib/persona";

export async function generateMetadata({ params }: { params: { handle: string } }): Promise<Metadata> {
  const p = findPerson(params.handle);
  const title = p ? `${p.name} — ${personaOf(p).persona} · Bittensor Wrapped 2026` : "Bittensor Wrapped 2026";
  const img = `/api/card/${params.handle}`;
  return { title, openGraph: { title, images: [{ url: img, width: 1200, height: 630 }] }, twitter: { card: "summary_large_image", images: [img] } };
}

export default function Page({ params }: { params: { handle: string } }) {
  const p = findPerson(params.handle);
  if (!p) {
    return (
      <section className="screen">
        <div className="eyebrow">Personal Wrapped</div>
        <h1 className="h">Not in our data yet.</h1>
        <p className="sub">We only build cards from curated, public information, and never guess about a person. Ask to be added and we will review it.</p>
        <p className="sub"><a href="/">← back to the year</a></p>
      </section>
    );
  }
  const { persona, line } = personaOf(p);
  return (
    <section className="screen">
      <div className="eyebrow">Personal Wrapped</div>
      <h1 className="big accent">{persona}</h1>
      <h2 className="h" style={{ marginTop: "1.5rem" }}>{p.name}</h2>
      <p className="sub">{line} {p.knownFor}</p>
      <p className="sub"><a href={`/api/card/${params.handle}`} download>Download X card</a> · <a href={`/api/card/${params.handle}?size=story`} download>Download story card</a> · <a href={p.source_url}>source ↗</a></p>
    </section>
  );
}
