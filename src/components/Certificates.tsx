import type { Profile } from "@/data/data";
import Reveal from "./Reveal";
import ZoomImage from "./ZoomImage";

export default function Certificates({ p }: { p: Profile }) {
  return (
    <section className="slide certs topo" id="certificates" data-nav>
      <p className="corner tl cap">Certificates</p>
      <p className="corner tr cap">Portfolio – {p.year}</p>

      <div className="certs-in">
        <Reveal as="header" className="certs-head">
          <h2 className="divt"><b>Certificates</b> <span>&amp; awards</span></h2>
          <span className="pill sm">{p.awards.length} certificates</span>
        </Reveal>

        {p.awards.map((a, i) => (
          <article key={a.id} className={`crow${i % 2 ? " flip" : ""}`}>
            <Reveal className="cdet" delay={80}>
              <p className="ckind">{a.kind}</p>
              <h3>{a.title}</h3>
              <p className="cissuer">{a.issuer}<span>{a.place}</span></p>
              <span className="pill sm cdate">{a.date}</span>
              <p className="csum">{a.summary}</p>
              <dl className="cgrid">
                {a.details.map((d) => (
                  <div key={d.label}><dt>{d.label}</dt><dd>{d.value}</dd></div>
                ))}
              </dl>
            </Reveal>
            <Reveal className="cimg" delay={200}>
              <ZoomImage src={a.image.src} alt={a.image.alt} width={a.image.width} height={a.image.height} label={a.title} />
            </Reveal>
          </article>
        ))}
      </div>

      <p className="corner bl">{p.tagline[0]}<br />{p.tagline[1]}</p>
    </section>
  );
}
