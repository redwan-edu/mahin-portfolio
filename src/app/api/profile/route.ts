import { getProfile } from "@/data/data";

export async function GET() {
  return Response.json(await getProfile());
}
