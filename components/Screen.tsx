import { ReactNode } from "react";
import Reveal from "./Reveal";

export default function Screen({ id, eyebrow, children }: { id: string; eyebrow: string; children: ReactNode }) {
  return (
    <section className="screen" id={id}>
      <Reveal><div className="eyebrow">{eyebrow}</div></Reveal>
      {children}
    </section>
  );
}
