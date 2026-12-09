import type { ContactKind, Profile } from "@/data/data";
import CopyButton from "./CopyButton";
import Reveal from "./Reveal";

const icons: Record<ContactKind, React.ReactNode> = {
  whatsapp: <path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8 18.8L4 20zM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 1c-1.2-.5-2.4-1.7-2.9-2.9l1-1-1-2L9 8.5z" />,
  phone: <path d="M6.6 3.5h2.8l1.4 4.2-2 1.4a12 12 0 0 0 6.1 6.1l1.4-2 4.2 1.4v2.8a2 2 0 0 1-2.2 2A16.6 16.6 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />,
  email: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5 12 13l8.5-6.5" /></>,
  instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" /></>,
  facebook: <path d="M14.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.5V4.4a20 20 0 0 0-2.3-.1c-2.3 0-3.8 1.4-3.8 3.9v2.3H9v3h2.5V21" />,
};

const names: Record<ContactKind, string> = { whatsapp: "WhatsApp", phone: "phone number", email: "email", instagram: "Instagram", facebook: "Facebook" };

export default function Contact({ p }: { p: Profile }) {
  return (
    <section className="slide contact topo" id="contact" data-nav>
      <p className="corner tr note">{p.footnote[0]}<br />{p.footnote[1]}</p>
      <div className="ct-in">
        <div>
          <Reveal as="h2" className="mega2">
            GET IN<br />T<span className="star">O</span>UCH! <span className="pill sm">{p.year}</span>
          </Reveal>
          <Reveal as="p" className="move" delay={150}><b>{p.contact.lineOne}</b><br />{p.contact.lineTwo}</Reveal>
        </div>
        <div className="ct-r">
          <Reveal as="span" className="pill sm" delay={100}>{p.contact.status}</Reveal>
          <ul className="links">
            {p.contact.links.map((l, i) => {
              const external = l.href.startsWith("http");
              return (
                <Reveal as="li" key={l.kind} delay={180 + i * 80}>
                  <span className="ic"><svg viewBox="0 0 24 24" aria-hidden="true">{icons[l.kind]}</svg></span>
                  <a href={l.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} aria-label={`${names[l.kind]}: ${l.label}`}>{l.label}</a>
                  {l.copy && <CopyButton text={l.copy} what={names[l.kind]} />}
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
      <p className="corner bl">{p.tagline[0]}<br />{p.tagline[1]}</p>
      <p className="corner br">© {p.year} {p.name}</p>
    </section>
  );
}
