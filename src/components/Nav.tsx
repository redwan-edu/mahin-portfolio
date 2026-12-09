"use client";

import { useEffect, useState } from "react";

export default function Nav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" }
    );
    document.querySelectorAll("[data-nav]").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <nav className="nav" aria-label="Sections">
      {items.map((it) => (
        <a key={it.id} href={`#${it.id}`} className={active === it.id ? "on" : undefined} aria-current={active === it.id ? "true" : undefined}>
          {it.label}
        </a>
      ))}
    </nav>
  );
}
