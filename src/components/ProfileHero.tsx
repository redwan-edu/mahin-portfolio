import Image from "next/image";
import type { Profile } from "@/data/data";
import Reveal from "./Reveal";

export default function ProfileHero({ p }: { p: Profile }) {
  return (
    <section className="slide profile" id="profile" data-nav>
      <Reveal className="photo">
        <Image src={p.portrait.src} alt={p.portrait.alt} fill priority sizes="100vw" className="photo-img" />
        <span className="vig" aria-hidden="true" />
      </Reveal>

      <div className="hi-copy">
        <Reveal as="h2" className="hi">
          Hi!
          <svg className="spark" aria-hidden="true"><use href="#spk" /></svg>
        </Reveal>
        {p.bio.map((para, i) => (
          <Reveal as="p" key={i} delay={120 + i * 110}>{para}</Reveal>
        ))}
      </div>

      <p className="corner bl">{p.tagline[0]}<br />{p.tagline[1]}</p>
      <p className="corner br cap">Portfolio – {p.year}</p>
    </section>
  );
}
