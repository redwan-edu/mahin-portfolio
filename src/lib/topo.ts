/** Warped contour-line backdrop, generated deterministically from a seed. */
export function topoSvg(seed: number): string {
  let s = seed;
  const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const W = 1440, H = 780, N = 52;
  const bumps = Array.from({ length: 6 }, (_, k) => ({
    x: ((k + 0.5) / 6) * W + (r() - 0.5) * 200,
    y: r() * H,
    a: (k % 2 ? 1 : -1) * (130 + r() * 150),
    sx: 140 + r() * 180,
    sy: 150 + r() * 220,
  }));
  const rip = { x: r() * W, y: r() * H };
  let d = "";
  for (let i = -10; i <= N + 10; i++) {
    const x0 = (i * W) / N;
    let p = "";
    for (let y = -30; y <= H + 30; y += 12) {
      let dx = 0;
      for (const b of bumps) {
        dx += b.a * Math.exp(-((x0 - b.x) ** 2) / (2 * b.sx ** 2) - ((y - b.y) ** 2) / (2 * b.sy ** 2));
      }
      dx += 16 * Math.sin(y / 18) * Math.exp(-((x0 - rip.x) ** 2) / 30000 - ((y - rip.y) ** 2) / 26000);
      p += (p ? "L" : "M") + (x0 + dx).toFixed(1) + " " + y;
    }
    d += p;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><path d="${d}" fill="none" stroke="#ffffff" stroke-opacity=".065" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>`;
}
