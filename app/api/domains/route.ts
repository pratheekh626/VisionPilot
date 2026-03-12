import { NextResponse } from "next/server";

import { domains } from "@/data/vision-pilot";

export async function GET() {
  return NextResponse.json({ domains });
}
