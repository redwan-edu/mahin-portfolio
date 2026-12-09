import { topoSvg } from "@/lib/topo";

export const dynamic = "force-static";

export function generateStaticParams() {
  return [{ seed: "a" }, { seed: "b" }];
}

const seeds: Record<string, number> = { a: 4211, b: 90731 };

export async function GET(_req: Request, ctx: { params: Promise<{ seed: string }> }) {
  const { seed } = await ctx.params;
  return new Response(topoSvg(seeds[seed] ?? 4211), {
    headers: { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
