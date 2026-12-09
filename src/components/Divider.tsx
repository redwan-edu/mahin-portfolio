import Reveal from "./Reveal";

export default function Divider({ bold, light }: { bold: string; light: string }) {
  return (
    <section className="slide divider topo b">
      <svg className="swoosh" viewBox="0 0 1440 780" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <g className="drift">
          <path d="M1660 930C1300 800 1080 560 740 480S280 330-260-160" fill="none" stroke="#0f6005" strokeWidth="520" filter="url(#bl1)" />
          <path d="M1660 890C1300 760 1080 520 740 440S280 290-260-200" fill="none" stroke="#2fcc12" strokeWidth="120" filter="url(#bl2)" />
          <path d="M1660 862C1300 732 1080 492 740 412S280 262-260-228" fill="none" stroke="#b6ff95" strokeWidth="22" filter="url(#bl2)" opacity=".55" />
        </g>
      </svg>
      <Reveal as="h2" className="divt">{bold} <span>{light}</span></Reveal>
    </section>
  );
}
