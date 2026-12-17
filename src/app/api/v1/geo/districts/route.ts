import { NextResponse } from "next/server";
import { getDistricts } from "@/server/queries/public";

export async function GET(req: Request) {
  const cityId = Number(new URL(req.url).searchParams.get("il"));
  if (!Number.isInteger(cityId) || cityId < 1 || cityId > 81) return NextResponse.json({ error: "Geçersiz il" }, { status: 400 });
  const rows = await getDistricts(cityId);
  return NextResponse.json({ data: rows }, { headers: { "cache-control": "public, max-age=86400" } });
}
