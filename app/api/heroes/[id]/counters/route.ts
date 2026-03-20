import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const heroId = parseInt(params.id);

  const { data, error } = await supabase
    .from("counter_picks")
    .select(`
      *,
      counter_hero:heroes!counter_id (
        id, name_th, name_en, role, lane, thumbnail_url
      )
    `)
    .eq("hero_id", heroId)
    .order("effectiveness", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(data, {
    headers: {
      "Cache-Control": "public, s-maxage=1800, stale-while-revalidate=3600",
    },
  });
}