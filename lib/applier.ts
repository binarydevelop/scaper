import { generateTailoredMaterials } from "@/lib/gemini";
import type { Application, Job, UserProfile } from "@/lib/types";

export async function autoApplyToJob(job: Job, profile: UserProfile): Promise<Application> {
  const materials = await generateTailoredMaterials(job.title, job.description);

  if (job.applyUrl.includes("captcha")) {
    throw new Error("Manual Required: CAPTCHA or complex workflow detected.");
  }

  return {
    id: crypto.randomUUID(),
    jobId: job.id,
    userId: profile.id,
    appliedAt: new Date().toISOString(),
    platform: job.source,
    resumeUsedUrl: profile.resumeUrl,
    coverLetterText: materials.coverLetter,
    status: "applied",
    notes: "Auto-applied via placeholder Playwright adapter."
  };
}
