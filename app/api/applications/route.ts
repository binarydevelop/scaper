import { NextResponse } from "next/server";
import { getAppSession } from "@/lib/auth";
import { getApplications } from "@/lib/store";

export async function GET() {
  const session = await getAppSession();
  return NextResponse.json({ applications: await getApplications(session?.user) });
}
