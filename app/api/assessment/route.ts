import { NextResponse } from "next/server";

import { buildChoosePathResult, getDomain } from "@/data/vision-pilot";

export async function POST(request: Request) {
  const body = (await request.json()) as { domainId?: string; familiarity?: string };
  const domain = getDomain(body.domainId ?? "coding");
  const result = buildChoosePathResult(domain.id, body.familiarity ?? "beginner");

  return NextResponse.json({
    domain: domain.name,
    marketDemand: domain.demand,
    subdomains: domain.subdomains,
    ...result,
  });
}
