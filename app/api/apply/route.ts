import { NextResponse } from "next/server";
import { getAppSession } from "@/lib/auth";
import { autoApplyToJob } from "@/lib/applier";
import { addApplication, getJobs, getProfile, updateJobStatus } from "@/lib/store";

export async function POST(request: Request) {
  const session = await getAppSession();
  const body = (await request.json()) as { jobId: string };
  const job = (await getJobs(session?.user)).find((entry) => entry.id === body.jobId);

  if (!job) {
    return NextResponse.json({ error: "Job not found" }, { status: 404 });
  }

  try {
    const application = await autoApplyToJob(job, await getProfile(session?.user));
    await addApplication(application, session?.user);
    return NextResponse.json({ application });
  } catch (error) {
    await updateJobStatus(job.id, "manual_required", session?.user);
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Unknown auto-apply error",
        status: "manual_required"
      },
      { status: 409 }
    );
  }
}
