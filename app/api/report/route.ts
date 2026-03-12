import { NextResponse } from "next/server";

import { buildConfusedResult, buildRadarData, reportHighlights } from "@/data/vision-pilot";

export async function GET() {
  return NextResponse.json({
    highlights: reportHighlights,
    radar: buildRadarData(["coding", "music", "writing", "art"]),
    confusedFlow: buildConfusedResult(),
  });
}
