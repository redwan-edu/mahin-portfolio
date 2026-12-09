import type { Profile } from "@/data/data";
import Reveal from "./Reveal";

export default function Education({ p }: { p: Profile }) {
  return (
    <section className="slide edu topo b" id="education" data-nav>
      <div className="band"><h2>Education</h2></div>
      <div className="edu-grid">
        <div className="col">
          <Reveal as="article" className="card">
            <h3>Exams</h3>
            <dl className="deg">
              {p.exams.map((c) => (
                <div key={c.short} className="deg-row">
                  <dt>{c.year || c.short}</dt>
                  <dd>
                    {c.name}
                    <small>{[c.school, c.detail].filter(Boolean).join(" · ")}</small>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal as="article" className="card" delay={100}>
            <h3>Languages</h3>
            <ul className="lang">
              {p.languages.map((l) => (
                <li key={l.name}>{l.name} <span>{l.level}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal as="article" className="card" delay={200}>
            <h3>Toolkit</h3>
            <div className="tools">
              {p.tools.map((t) => (
                <span key={t.label} className="tool" style={{ color: t.color }} title={t.name} aria-label={t.name}>{t.label}</span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal as="article" className="card" delay={150}>
          <h3>Experience</h3>
          <ul className="tline">
            {p.experience.map((r) => (
              <li key={r.company}>
                <b>{r.company}</b><span className="tag">{r.tag}</span>
                <br />{r.title}
                <span className="sub">{r.detail}</span>
                <time>{r.period}</time>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal as="article" className="card" delay={300}>
          <h3>Skills</h3>
          <ul className="skills">
            {p.skills.map((s) => (
              <li key={s.group}>
                <h4>{s.group}</h4>
                {s.items.map((it) => <span key={it} className="sk">{it}</span>)}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
