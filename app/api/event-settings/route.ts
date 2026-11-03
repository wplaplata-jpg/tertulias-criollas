import { NextResponse } from "next/server";

import { getEventDate } from "@/lib/event-settings";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    eventDate: await getEventDate()
  });
}
