import type { Product } from "@/data/data";
import Reveal from "./Reveal";

export default function ProductSlide({ product, label, year, tagline }: { product: Product; label: string; year: number; tagline: [string, string] }) {
  const { logo } = product;
  // Panel sized to the logo's own proportions, standing on a lit plinth.
  const pw = 640;
  const ph = Math.round((pw * logo.height) / logo.width);
  const px = (1000 - pw) / 2;
  const py = 470 - ph - 6;

  return (
    <section className="slide proj" aria-label={product.title}>
      <p className="corner tl cap">{label}</p>
      <p className="corner tr cap">Portfolio – {year}</p>

      <div className="side">
        <Reveal as="h3">{product.title}</Reveal>
        <Reveal as="p" delay={100}>{product.description}</Reveal>
        <Reveal as="dl" className="meta" delay={200}>
          {product.meta.map((m) => (
            <div key={m.label} className="meta-row"><dt>{m.label}</dt><dd>{m.value}</dd></div>
          ))}
        </Reveal>
        {product.cta && (
          <Reveal as="a" className="btn" href={product.cta.href} delay={300}>
            {product.cta.label} <span aria-hidden="true">↗</span>
          </Reveal>
        )}
      </div>

      <div className="stage">
        <Reveal className="fit scene">
          <svg viewBox="0 0 1000 620" role="img" aria-label={logo.alt}>
            <defs>
              <radialGradient id={`fw-${product.id}`} cx=".5" cy=".1" r=".85"><stop offset="0" stopColor="#4b4a46" /><stop offset=".55" stopColor="#272725" /><stop offset="1" stopColor="#171717" /></radialGradient>
              <linearGradient id={`ff-${product.id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2d2c29" /><stop offset="1" stopColor="#141414" /></linearGradient>
              <linearGradient id={`fp-${product.id}`} x1="0" x2="1"><stop offset="0" stopColor="#3b3a37" /><stop offset="1" stopColor="#222221" /></linearGradient>
              <linearGradient id={`beam-${product.id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".14" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
              <linearGradient id={`shade-${product.id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".08" /><stop offset=".6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".22" /></linearGradient>
              <clipPath id={`clip-${product.id}`}><rect x={px} y={py} width={pw} height={ph} rx="10" /></clipPath>
            </defs>
            <rect width="1000" height="620" fill={`url(#fw-${product.id})`} />
            <rect y="455" width="1000" height="165" fill={`url(#ff-${product.id})`} />
            <polygon points="420,0 580,0 930,620 70,620" fill={`url(#beam-${product.id})`} />
            <rect x="150" y="470" width="700" height="150" fill={`url(#fp-${product.id})`} />
            <rect x="150" y="470" width="700" height="4" fill="#64625c" />
            <ellipse cx="500" cy="472" rx={pw / 2 + 10} ry="9" fill="#000" opacity=".7" filter="url(#bl3)" />
            <rect x={px} y={py + 14} width={pw} height={ph} rx="10" fill="#000" opacity=".55" filter="url(#bl3)" />
            <g clipPath={`url(#clip-${product.id})`}>
              <image href={logo.src} x={px} y={py} width={pw} height={ph} preserveAspectRatio="xMidYMid slice" />
              <rect x={px} y={py} width={pw} height={ph} fill={`url(#shade-${product.id})`} />
            </g>
            <rect x={px} y={py} width={pw} height={ph} rx="10" fill="none" stroke="#fff" strokeOpacity=".18" />
          </svg>
        </Reveal>
      </div>

      <p className="corner bl">{tagline[0]}<br />{tagline[1]}</p>
    </section>
  );
}
