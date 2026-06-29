import { NextResponse } from "next/server";
import { getProfile, saveProfile } from "@/lib/store";
import { getAppSession } from "@/lib/auth";

export async function GET() {
  const session = await getAppSession();
  const profile = await getProfile(session?.user);
  return NextResponse.json({ profile });
}

export async function PUT(request: Request) {
  const session = await getAppSession();
  const profile = await saveProfile(await request.json(), session?.user);
  return NextResponse.json({ profile });
}
