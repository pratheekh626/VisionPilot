import { NextResponse } from "next/server";

import { roadmapPreview } from "@/data/vision-pilot";

export async function GET() {
  return NextResponse.json({ roadmap: roadmapPreview });
}
