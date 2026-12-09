import type { Profile } from "@/data/data";
import Reveal from "./Reveal";

export default function Intro({ p }: { p: Profile }) {
  return (
    <section className="slide intro topo" id="intro" data-nav>
      <div className="intro-in">
        <Reveal as="span" className="pill">
          {p.role}
        </Reveal>
        <Reveal as="h1" className="mega" delay={120} aria-label={p.name}>
          <span aria-hidden="true">{p.name.toUpperCase()}</span>
          <span className="smear s1" aria-hidden="true">
            {p.name.toUpperCase()}
          </span>
          <span className="smear s2" aria-hidden="true">
            {p.name.toUpperCase()}
          </span>
        </Reveal>
        <Reveal as="p" className="name" delay={260}>
          Portfolio <span className="pill sm">{p.year}</span>
        </Reveal>
      </div>
      <p className="corner bl">
        {p.tagline[0]}
        <br />
        {p.tagline[1]}
      </p>
    </section>
  );
}
