import { NextResponse } from "next/server";
import { getAppSession } from "@/lib/auth";
import { getJobs, updateJobStatus } from "@/lib/store";

export async function GET() {
  const session = await getAppSession();
  return NextResponse.json({ jobs: await getJobs(session?.user) });
}

export async function PATCH(request: Request) {
  const session = await getAppSession();
  const body = (await request.json()) as { jobId: string; status: Parameters<typeof updateJobStatus>[1] };
  const updated = await updateJobStatus(body.jobId, body.status, session?.user);

  if (!updated) {
    return NextResponse.json({ error: "Job not found" }, { status: 404 });
  }

  return NextResponse.json({ job: updated });
}
